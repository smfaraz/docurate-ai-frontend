import React from 'react';
import { ApiAnalysisResult } from '../types';
import { XCircleIcon, LightBulbIcon } from './Icons';
import SkeletonLoader from './SkeletonLoader';
import SoftRotatingShape from './SoftRotatingShape';

interface ResponseDisplayProps {
    result: ApiAnalysisResult | null;
    questions: string[];
    error: string | null;
    isLoading: boolean;
}

// A new component to display a single Q&A pair
const AnswerCard: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
    return (
        <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200/80">
            <div className="mb-3">
                <p className="text-sm font-semibold text-gray-500 mb-2">Question</p>
                <p className="text-[#564433] font-medium">{question}</p>
            </div>
            <div>
                 <p className="text-sm font-semibold text-gray-500 mb-2 flex items-center">
                    <LightBulbIcon className="h-4 w-4 mr-2 text-yellow-500"/>
                    Answer
                 </p>
                <p className="text-[#564433]">{answer}</p>
            </div>
        </div>
    );
};


const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ result, questions, error, isLoading }) => {
    if (isLoading) {
        return <div className="mt-8"><SkeletonLoader /></div>;
    }

    if (error) {
        return (
            <div className="mt-8 bg-red-100 text-red-800 p-5 rounded-lg shadow-lg border border-red-300">
                <div className="flex items-start">
                    <XCircleIcon className="h-6 w-6 text-red-500 mr-3 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="font-bold text-lg">Analysis Error</h3>
                        <p className="mt-1">{error}</p>
                    </div>
                </div>
            </div>
        );
    }
    
    if (!result) {
        return (
            <div className="mt-8 text-center text-gray-500 p-8 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center">
                <SoftRotatingShape color="#e1b3d7" />
                <h3 className="text-xl font-bold text-[#564433] mt-2">Ready to Analyze</h3>
                <p className="max-w-xs mx-auto mt-1">Your AI-powered analysis will appear here.</p>
            </div>
        );
    }

    return (
        <div className="mt-8">
            <h3 className="text-3xl font-extrabold text-[#564433] mb-5 pb-4 border-b border-gray-200">Analysis Result</h3>
            <div className="space-y-4">
                {result.answers.map((answer, index) => (
                    <AnswerCard key={index} question={questions[index]} answer={answer} />
                ))}
            </div>
        </div>
    );
};

export default ResponseDisplay;