"use client";

import { useState, useEffect } from "react";
import { getEquivalentWords } from "~/server/actions/Gematria"; // Import the server action

export default function Leaderboard({
  label,
  value,
  string,
}: {
  label: string;
  value: number;
  string: string;
}) {
  const [matches, setMatches] = useState<
    { word: string; searchCount: number | null }[]
  >([]);

  useEffect(() => {
    const fetchMatches = async () => {
      if (value > 0) {
        const data = await getEquivalentWords(
          value,
          label.toLowerCase() as any,
        );
        setMatches(data);
      } else {
        setMatches([]);
      }
    };

    const timer = setTimeout(fetchMatches, 300); // Debounce to save DB queries
    return () => clearTimeout(timer);
  }, [value, label]);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-amber-600 flex flex-col items-center">
      <span className="text-amber-800 font-bold uppercase tracking-widest text-xs mb-2">
        {label}
      </span>
      <span className="text-5xl font-black text-slate-800">{value}</span>

      {/* Leaderboard Section */}
      <div className="mt-6 w-full border-t pt-4">
        <h3 className="text-xs font-bold text-amber-900 uppercase mb-3">
          Equivalent Terms
        </h3>
        {matches.length > 0 ? (
          <ul className="space-y-2 w-full">
            {matches.map((match, i) => (
              <li
                key={i}
                className="flex justify-between text-sm bg-amber-50 px-3 py-1 rounded"
              >
                <span className="font-medium text-slate-700">{match.word}</span>
                <span className="text-amber-600 text-[10px] italic">
                  #{match.searchCount}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[10px] text-gray-400 text-center italic">
            No other matches yet...
          </p>
        )}
      </div>
    </div>
  );
}
