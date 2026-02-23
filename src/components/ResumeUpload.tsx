import React, { useState } from 'react';
import { Upload, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from './UI';
import { cn } from '../utils/cn';

interface ResumeUploadProps {
    onUpload: (text: string) => void;
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onUpload }) => {
    const [dragActive, setDragActive] = useState(false);
    const [fileName, setFileName] = useState<string | null>(null);

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFiles(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFiles(e.target.files[0]);
        }
    };

    const handleFiles = (file: File) => {
        setFileName(file.name);
        // Mocking text extraction
        const reader = new FileReader();
        reader.onload = (e) => {
            onUpload(e.target?.result as string || "Sample extracted resume text for " + file.name);
        };
        reader.readAsText(file);
    };

    return (
        <div className="max-w-xl mx-auto">
            <div
                className={cn(
                    "relative border-2 border-dashed rounded-2xl p-12 transition-all duration-300 text-center",
                    dragActive ? "border-primary-500 bg-primary-50" : "border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50",
                    fileName ? "border-accent-500 bg-accent-50" : ""
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={handleFileChange}
                />

                <div className="flex flex-col items-center">
                    {fileName ? (
                        <>
                            <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="w-8 h-8 text-accent-600" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 mb-1">{fileName}</h4>
                            <p className="text-gray-500 mb-6">File uploaded successfully</p>
                            <Button variant="outline" size="sm" onClick={() => setFileName(null)}>
                                Change File
                            </Button>
                        </>
                    ) : (
                        <>
                            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
                                <Upload className="w-8 h-8 text-primary-600" />
                            </div>
                            <h4 className="text-xl font-semibold text-gray-900 mb-1">Upload your resume</h4>
                            <p className="text-gray-500 mb-6 font-medium">Drag and drop or click to browse</p>
                            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-400">
                                <div className="flex items-center gap-1">
                                    <FileText className="w-3 h-3" /> PDF, DOCX, TXT
                                </div>
                                <div className="flex items-center gap-1">
                                    <AlertCircle className="w-3 h-3" /> Max size 10MB
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
