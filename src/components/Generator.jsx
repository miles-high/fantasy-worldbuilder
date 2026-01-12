import React, { useState } from 'react';
import ResultCard from './ResultCard.jsx';
import { generateByCategory } from '../utils/generators.js';
import { getRandomNumber } from '../utils/random.js';

const categories = [
  'Tribe / Culture',
  'Creature',
  'Artifact',
  'Magic Ability',
  'Conflict Hook'
];

export default function Generator() {
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [results, setResults] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Generate 1-3 results
    const count = getRandomNumber(1, 3);
    const newResults = [];
    
    for (let i = 0; i < count; i++) {
      newResults.push(generateByCategory(selectedCategory));
    }
    
    // Add a small delay for better UX
    setTimeout(() => {
      setResults(newResults);
      setIsGenerating(false);
    }, 300);
  };

  return (
    <div className="bg-slate-800 rounded-lg p-6 shadow-lg">
      <div className="mb-6">
        <label htmlFor="category" className="block text-sm font-medium text-slate-300 mb-2">
          Select Category
        </label>
        <select
          id="category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-slate-100 focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full bg-amber-500 hover:bg-amber-600 disabled:bg-slate-600 disabled:cursor-not-allowed text-slate-900 font-semibold py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-800"
      >
        {isGenerating ? 'Generating...' : 'Generate'}
      </button>

      {results.length > 0 && (
        <div className="mt-8 space-y-4">
          <h2 className="text-xl font-semibold text-slate-200 mb-4">Results</h2>
          {results.map((result, index) => (
            <ResultCard key={index} {...result} />
          ))}
        </div>
      )}

      <div className="mt-8 pt-6 border-t border-slate-700">
        <button
          className="w-full bg-slate-700 hover:bg-slate-600 text-slate-200 font-medium py-3 px-6 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500"
        >
          Get the Full Worldbuilding Pack
        </button>
      </div>
    </div>
  );
}
