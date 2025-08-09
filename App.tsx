import React, { useState } from 'react';
import SourceDocument from './components/SourceDocument';
import QueryInput from './components/QueryInput';
import ResponseDisplay from './components/ResponseDisplay';
import HomePage from './components/HomePage';
import DocumentUpload from './components/DocumentUpload'; // Re-imported
import { processBatchQuery } from './services/apiService';
import { ApiAnalysisResult } from './types';

// Sample data from the new requirements
const SAMPLE_DOC_URL = "https://hackrx.blob.core.windows.net/assets/policy.pdf?sv=2023-01-03&st=2025-07-04T09%3A11%3A24Z&se=2027-07-05T09%3A11%3A00Z&sr=b&sp=r&sig=N4a9OU0w0QXO6AOIBiu4bpl7AXvEZogeT%2FjUHNO7HzQ%3D";
const SAMPLE_QUESTIONS = [
    "What is the grace period for premium payment under the National Parivar Mediclaim Plus Policy?",
    "What is the waiting period for pre-existing diseases (PED) to be covered?",
    "Does this policy cover maternity expenses, and what are the conditions?",
    "What is the waiting period for cataract surgery?",
    "Are the medical expenses for an organ donor covered under this policy?",
    "What is the No Claim Discount (NCD) offered in this policy?",
    "Is there a benefit for preventive health check-ups?",
    "How does the policy define a 'Hospital'?",
    "What is the extent of coverage for AYUSH treatments?",
    "Are there any sub-limits on room rent and ICU charges for Plan A?"
];

const App: React.FC = () => {
    const [currentPage, setCurrentPage] = useState<'home' | 'app'>('home');
    const [analysisResult, setAnalysisResult] = useState<ApiAnalysisResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [fileName, setFileName] = useState<string | null>(null);
    const [query, setQuery] = useState<string>('Click "Process" to analyze the uploaded document.');

    const handleDocumentUpload = (uploadedFileName: string) => {
        setFileName(uploadedFileName);
        setError(null);
        setAnalysisResult(null);
    };

    const handleClearDocument = () => {
        setFileName(null);
        setAnalysisResult(null);
        setError(null);
    };

    const handleProcessQuery = async () => {
        if (!fileName) return;
        setIsLoading(true);
        setError(null);
        setAnalysisResult(null);
        try {
            // Backend call still uses the required sample URL
            const result = await processBatchQuery(SAMPLE_DOC_URL, SAMPLE_QUESTIONS);
            setAnalysisResult(result);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unexpected error occurred while processing the query.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    const isDocumentReady = !!fileName;

    if (currentPage === 'home') {
        return <HomePage onLaunchApp={() => setCurrentPage('app')} />;
    }

    return (
        <div className="min-h-screen font-sans p-4 sm:p-6 lg:p-8 flex flex-col">
            <main className="max-w-7xl mx-auto flex-grow w-full">
                <header className="flex flex-col items-center mb-10">
                    <a href="/" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }} className="block mb-4">
                        <img src="/logo.png" alt="DocurateAI Logo" className="w-auto h-16" />
                    </a>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Left Column: Document Upload/Display */}
                    <div className="h-full">
                        {isDocumentReady && fileName ? (
                            <SourceDocument 
                                content={`Processing: ${fileName}`}
                                fileName={fileName}
                                onClear={handleClearDocument}
                            />
                        ) : (
                            <DocumentUpload
                                onUpload={handleDocumentUpload}
                                setError={setError}
                            />
                        )}
                    </div>

                    {/* Right Column: Query and Response */}
                    <div className="space-y-8">
                        <QueryInput
                            query={query}
                            setQuery={setQuery}
                            onSubmit={handleProcessQuery}
                            isLoading={isLoading}
                            isDocumentReady={isDocumentReady}
                        />
                        <ResponseDisplay
                            result={analysisResult}
                            questions={SAMPLE_QUESTIONS}
                            error={error}
                            isLoading={isLoading}
                        />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default App;