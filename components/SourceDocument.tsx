import React from 'react';
import { DocumentTextIcon, TrashIcon } from './Icons';

interface SourceDocumentProps {
    content: string;
    fileName: string;
    onClear: () => void;
}

const SourceDocument: React.FC<SourceDocumentProps> = ({ content, fileName, onClear }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col transition-all duration-300 animate-fade-in-up">
            <div className="flex items-center justify-between text-[#564433] mb-4 pb-4 border-b border-[#f0e9e4]">
                <div className="flex items-center min-w-0">
                    <DocumentTextIcon className="h-7 w-7 mr-3 text-[#C18D6F] flex-shrink-0"/>
                    <h2 className="text-xl font-bold truncate" title={fileName}>{fileName}</h2>
                </div>
                <button
                    onClick={onClear}
                    className="flex items-center justify-center h-9 w-9 text-[#918573] hover:bg-[#C18D6F]/20 hover:text-[#C18D6F] transition-all duration-200 rounded-full transform hover:scale-110 hover:rotate-6"
                    title="Clear document"
                    aria-label="Clear document and upload a new one"
                >
                    <TrashIcon className="h-5 w-5" />
                </button>
            </div>
            <div className="bg-[#fdf9f6] border border-[#f0e9e4] rounded-lg p-4 flex-grow overflow-y-auto custom-scrollbar">
                <pre className="text-sm text-[#564433] whitespace-pre-wrap font-sans leading-relaxed">
                    {content}
                </pre>
            </div>
        </div>
    );
};

export default SourceDocument;