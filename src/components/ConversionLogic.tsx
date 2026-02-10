export const SimpleConversion = new Map<string, number>([
  ["a", 1],
  ["b", 2],
  ["c", 3],
  ["d", 4],
  ["e", 5],
  ["f", 6],
  ["g", 7],
  ["h", 8],
  ["i", 9],
  ["j", 10],
  ["k", 11],
  ["l", 12],
  ["m", 13],
  ["n", 14],
  ["o", 15],
  ["p", 16],
  ["q", 17],
  ["r", 18],
  ["s", 19],
  ["t", 20],
  ["u", 21],
  ["v", 22],
  ["w", 23],
  ["x", 24],
  ["y", 25],
  ["z", 26],
]);

export const EnglishConversion = new Map<string, number>([
  ["a", 6],
  ["b", 12],
  ["c", 18],
  ["d", 24],
  ["e", 30],
  ["f", 36],
  ["g", 42],
  ["h", 48],
  ["i", 54],
  ["j", 60],
  ["k", 66],
  ["l", 72],
  ["m", 78],
  ["n", 84],
  ["o", 90],
  ["p", 96],
  ["q", 102],
  ["r", 108],
  ["s", 114],
  ["t", 120],
  ["u", 126],
  ["v", 132],
  ["w", 138],
  ["x", 144],
  ["y", 150],
  ["z", 156],
]);

export const HebrewConversion = new Map<string, number>([
  ["a", 1],
  ["b", 2],
  ["c", 3],
  ["d", 4],
  ["e", 5],
  ["f", 6],
  ["g", 7],
  ["h", 8],
  ["i", 9],
  ["j", 600],
  ["k", 10],
  ["l", 20],
  ["m", 30],
  ["n", 40],
  ["o", 50],
  ["p", 60],
  ["q", 70],
  ["r", 80],
  ["s", 90],
  ["t", 100],
  ["u", 200],
  ["v", 700],
  ["w", 900],
  ["x", 300],
  ["y", 400],
  ["z", 500],
]);

export function convertWordToValue(Word: string, Type: string) {
  let Value = 0;
  let ConversionDict =
    Type === "Simple"
      ? SimpleConversion
      : Type === "English"
        ? EnglishConversion
        : HebrewConversion;

  for (let i = 0; i < Word.length; i++) {
    const char = Word.charAt(i).toLowerCase();
    const value = ConversionDict.get(char);
    if (value !== undefined) {
      Value += value;
    }
  }

  return Value;
}

export function getWordValueList(Word: string, Type: string) {
  let List: { char: string; value: number }[] = [];

  let ConversionDict =
    Type === "Simple"
      ? SimpleConversion
      : Type === "English"
        ? EnglishConversion
        : HebrewConversion;

  for (let i = 0; i < Word.length; i++) {
    const char = Word.charAt(i).toLowerCase();
    const value = ConversionDict.get(char);
    if (value !== undefined) {
      List.push({ char, value });
    }
  }

  return List;
}
