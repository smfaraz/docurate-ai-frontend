import React, { useState } from 'react';
import { CloudArrowUpIcon } from './Icons';

interface DocumentUploadProps {
    onUpload: (fileName: string) => void;
    setError: (error: string | null) => void;
}

const DocumentUpload: React.FC<DocumentUploadProps> = ({ onUpload, setError }) => {
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileSelected = (file: File) => {
        if (file.type !== 'application/pdf') {
            setError("Invalid file type. Please upload a PDF file.");
            return;
        }
        setError(null);
        onUpload(file.name);
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        handleFileSelected(file);
        // Clear the input value to allow re-uploading the same file
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        setIsDragging(true);
    };
    
    const handleDragLeave = (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
        event.preventDefault();
        setIsDragging(false);
        const file = event.dataTransfer.files?.[0];
        if (file) {
            handleFileSelected(file);
        }
    };
    
    const dragDropClasses = isDragging
        ? 'bg-[#DBB193]/20 border-[#C18D6F] scale-105'
        : 'border-[#C5B7AC] hover:border-[#C18D6F]';

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 h-full flex flex-col justify-center items-center animate-fade-in-up">
            <input
                type="file"
                id="pdf-upload"
                className="hidden"
                accept=".pdf"
                onChange={handleFileChange}
                ref={fileInputRef}
            />
            <label
                htmlFor="pdf-upload"
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center w-full h-full border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300 ease-in-out p-10 text-center ${dragDropClasses}`}
            >
                <CloudArrowUpIcon className="h-12 w-12 text-[#C5B7AC] mb-4" />
                <h2 className="text-xl font-bold text-[#564433]">Upload Policy Document</h2>
                <p className="text-[#918573] mt-1">Drag & drop a PDF file here, or click to select</p>
            </label>
        </div>
    );
};

export default DocumentUpload;