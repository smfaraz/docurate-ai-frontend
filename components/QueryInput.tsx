// components/QueryInput.tsx

import React from 'react';
import { SparklesIcon } from './Icons';

interface QueryInputProps {
    query: string;
    setQuery: (query: string) => void;
    onSubmit: () => void;
    isLoading: boolean;
    isDocumentReady: boolean;
}

const QueryInput: React.FC<QueryInputProps> = ({ query, setQuery, onSubmit, isLoading, isDocumentReady }) => {
    const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault();
            if (!isLoading && isDocumentReady && query.trim()) {
                onSubmit();
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 transition-all duration-300">
            <label htmlFor="query" className="block text-lg font-bold text-[#564433] mb-3">
                Enter Your Query
            </label>
            <div className="relative">
                <textarea
                    id="query"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="e.g., '46-year-old male, knee surgery, 3-month-old policy'"
                    className="w-full h-28 p-3 bg-[#fdf9f6] border border-[#C5B7AC] rounded-lg focus:ring-2 focus:ring-[#a7c7e7]/80 focus:border-[#a7c7e7] transition-all duration-200 disabled:bg-[#f0e9e4] disabled:placeholder-[#918573]/80 resize-none"
                    disabled={isLoading || !isDocumentReady}
                    aria-disabled={isLoading || !isDocumentReady}
                />
                 {!isDocumentReady && (
                     <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm rounded-lg">
                        <p className="text-base font-semibold text-[#564433] p-4 bg-gray-200/50 rounded-md shadow-sm">
                            Please upload a policy document first.
                        </p>
                    </div>
                )}
            </div>
            <button
                onClick={onSubmit}
                disabled={isLoading || !query.trim() || !isDocumentReady}
                className="mt-4 w-full flex items-center justify-center bg-[#a7c7e7] text-white font-bold py-3 px-4 rounded-lg hover:bg-[#96b6d5] disabled:bg-[#C5B7AC] disabled:text-white/80 disabled:cursor-not-allowed transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#a7c7e7] pastel-shadow disabled:shadow-none"
            >
                <SparklesIcon className={`h-5 w-5 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Analyzing...' : 'Process Query'}
            </button>
        </div>
    );
};

export default QueryInput;