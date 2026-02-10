"use client";

import { useState } from "react";
import { convertWordToValue, getWordValueList } from "./ConversionLogic";
import { recordSearch } from "~/server/actions/Gematria";
import Leaderboard from "./Leaderboard";

export default function Converter() {
  const [userInput, setUserInput] = useState("");

  const [results, setResults] = useState({
    simple: 0,
    english: 0,
    hebrew: 0,
  });

  const handleUpdate = async (val: string) => {
    setUserInput(val);

    // Update all three values at once
    setResults({
      simple: convertWordToValue(val, "Simple"),
      english: convertWordToValue(val, "English"),
      hebrew: convertWordToValue(val, "Hebrew"),
    });

    await recordSearch(val);
  };

  return (
    <div className="flex flex-col items-center gap-12 w-full max-w-4xl">
      <form onSubmit={(e) => e.preventDefault()} className="w-full max-w-md">
        <input
          type="text"
          placeholder="Enter a word..."
          value={userInput}
          onChange={(e) => handleUpdate(e.target.value)}
          className="w-full rounded-xl border-2 border-amber-200 bg-white p-5 text-xl text-black shadow-lg outline-none focus:border-amber-500 transition-all"
        />
      </form>

      {/* Responsive Grid for Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        <ResultCard label="Simple" value={results.simple} string={userInput} />
        <ResultCard
          label="English"
          value={results.english}
          string={userInput}
        />
        <ResultCard label="Hebrew" value={results.hebrew} string={userInput} />
      </div>

      <Leaderboard label="Simple" value={results.simple} string={userInput} />
      <Leaderboard label="English" value={results.english} string={userInput} />
      <Leaderboard label="Hebrew" value={results.hebrew} string={userInput} />
    </div>
  );
}

// Small helper component for the cards
function ResultCard({
  label,
  value,
  string,
}: {
  label: string;
  value: number;
  string: string;
}) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border-b-4 border-amber-600 flex flex-col items-center">
      <span className="text-amber-800 font-bold uppercase tracking-widest text-xs mb-2">
        {label}
      </span>
      <span className="text-5xl font-black text-slate-800">{value}</span>

      {getWordValueList(string, label).length > 0 && (
        <div className="mt-4 w-full">
          <h3 className="text-sm font-semibold text-gray-500 mb-2">
            Letter Values
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {getWordValueList(string, label).map((item, index) => (
              <LetterCard key={index} char={item.char} value={item.value} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function LetterCard({ char, value }: { char: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border-b-2 border-amber-400 flex flex-col items-center">
      <span className="text-amber-700 font-semibold text-sm">{char}</span>
      <span className="text-xl font-bold text-slate-700">{value}</span>
    </div>
  );
}
