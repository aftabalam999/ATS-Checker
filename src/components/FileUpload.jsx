import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export function FileUpload({ onUpload, isAnalyzing }) {
    const onDrop = useCallback((acceptedFiles) => {
        if (acceptedFiles?.length > 0) {
            onUpload(acceptedFiles[0]);
        }
    }, [onUpload]);

    const { getRootProps, getInputProps, isDragActive, fileRejections } = useDropzone({
        onDrop,
        accept: {
            'application/pdf': ['.pdf'],
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
        },
        maxFiles: 1,
        multiple: false
    });

    return (
        <div className="w-full max-w-2xl mx-auto">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-4">
                    Is your resume good enough?
                </h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    A free and fast AI resume checker doing 16 crucial checks to ensure your resume is ready to perform and get you interview callbacks.
                </p>
            </div>

            <div
                {...getRootProps()}
                className={cn(
                    "relative group cursor-pointer flex flex-col items-center justify-center w-full p-12 py-16 border-2 border-dashed rounded-2xl transition-all duration-300 ease-in-out bg-white shadow-sm hover:shadow-md",
                    isDragActive ? "border-primary bg-primary/5 scale-[1.01]" : "border-gray-300 hover:border-primary/50",
                    isAnalyzing && "pointer-events-none opacity-80"
                )}
            >
                <input {...getInputProps()} />

                <AnimatePresence mode="wait">
                    {isAnalyzing ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center"
                        >
                            <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4" />
                            <p className="text-lg font-medium text-gray-700">Analyzing your resume...</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center text-center space-y-4"
                        >
                            <div className="p-4 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors">
                                <Upload className="w-10 h-10 text-primary" />
                            </div>
                            <div>
                                <p className="text-xl font-semibold text-gray-900">
                                    Drop your resume here or choose a file
                                </p>
                                <p className="text-sm text-gray-500 mt-2">
                                    PDF & DOCX only. Max 2MB file size.
                                </p>
                            </div>
                            <button className="mt-4 px-8 py-3 bg-primary text-white rounded-lg font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:-translate-y-0.5 transition-all duration-200">
                                Upload Your Resume
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {fileRejections.length > 0 && (
                <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>Invalid file type. Please upload a PDF or DOCX file.</p>
                </div>
            )}

            <div className="mt-8 flex justify-center items-center gap-2 text-sm text-gray-500 font-medium">
                <div className="w-2 h-2 rounded-full bg-gray-400" />
                Privacy guaranteed
            </div>
        </div>
    );
}
