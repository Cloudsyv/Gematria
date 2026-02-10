"use server";

import { db } from "~/server/db";
import { gematriaTerms } from "~/server/db/schema";
import { sql, eq, desc } from "drizzle-orm";
import { convertWordToValue } from "~/components/ConversionLogic";
import { revalidatePath } from "next/cache";

export async function recordSearch(word: string) {
  const lowerWord = word.toLowerCase().trim();
  if (!lowerWord) return;

  // 1. Calculate the values
  const simple = convertWordToValue(lowerWord, "Simple");
  const english = convertWordToValue(lowerWord, "English");
  const hebrew = convertWordToValue(lowerWord, "Hebrew");

  try {
    await db
      .insert(gematriaTerms)
      .values({
        word: lowerWord,
        simpleValue: simple,
        englishValue: english,
        hebrewValue: hebrew,
      })
      .onConflictDoUpdate({
        target: gematriaTerms.word,
        set: {
          searchCount: sql`${gematriaTerms.searchCount} + 1`,
        },
      });

    // 3. Clear the cache for the results page so the user sees the update
    revalidatePath("/");
  } catch (error) {
    console.error("Database error:", error);
  }
}

export async function getEquivalentWords(
  value: number,
  type: "simple" | "english" | "hebrew",
) {
  if (value === 0) return [];

  const columnMap = {
    simple: gematriaTerms.simpleValue,
    english: gematriaTerms.englishValue,
    hebrew: gematriaTerms.hebrewValue,
  };

  return await db
    .select({
      word: gematriaTerms.word,
      searchCount: gematriaTerms.searchCount,
    })
    .from(gematriaTerms)
    .where(eq(columnMap[type], value))
    .orderBy(desc(gematriaTerms.searchCount))
    .limit(10);
}
