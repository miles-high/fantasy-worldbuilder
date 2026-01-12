import React from 'react';

export default function ResultCard({ title, description, type }) {
  const handleCopy = () => {
    const textToCopy = `${title}\n\n${description}`;
    navigator.clipboard.writeText(textToCopy);
  };

  return (
    <div className="bg-slate-700 rounded-lg p-5 shadow-md border border-slate-600">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-amber-400">{title}</h3>
        <span className="text-xs font-medium text-slate-400 bg-slate-600 px-2 py-1 rounded">
          {type}
        </span>
      </div>
      <p className="text-slate-300 text-sm leading-relaxed mb-4">{description}</p>
      <button
        onClick={handleCopy}
        className="text-sm text-slate-400 hover:text-amber-400 transition-colors duration-200 focus:outline-none focus:underline"
      >
        Copy to Clipboard
      </button>
    </div>
  );
}
