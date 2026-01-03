import { useState } from 'react';
import { Sparkles, X, CheckCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function FixMistakesModal({ isOpen, onClose, issueType, issues, onFix }) {
    const [isFixing, setIsFixing] = useState(false);
    const [isFixed, setIsFixed] = useState(false);

    const handleFix = () => {
        setIsFixing(true);
        // Simulate AI processing
        setTimeout(() => {
            setIsFixing(false);
            setIsFixed(true);
            // Notify parent after a short delay to show success state
            setTimeout(() => {
                onFix();
                onClose();
                setIsFixed(false); // Reset for next time
            }, 1500);
        }, 2000);
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
                >
                    <div className="relative p-6 text-center">
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mx-auto w-16 h-16 bg-gradient-to-tr from-purple-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/20">
                            {isFixed ? (
                                <CheckCircle className="w-8 h-8 text-white" />
                            ) : (
                                <Sparkles className="w-8 h-8 text-white" />
                            )}
                        </div>

                        <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {isFixed ? "Mistakes Fixed!" : `Fix ${issueType}`}
                        </h3>

                        <p className="text-gray-500 mb-8">
                            {isFixed
                                ? "Your resume has been polished. Great job!"
                                : `We found ${issues.length} issue${issues.length !== 1 ? 's' : ''}. Let our AI assist you in correcting them instantly.`}
                        </p>

                        {!isFixed ? (
                            <div className="space-y-3">
                                <div className="bg-gray-50 rounded-lg p-4 text-left border border-gray-100 max-h-40 overflow-y-auto">
                                    <ul className="space-y-2">
                                        {issues.slice(0, 3).map((issue, idx) => (
                                            <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                                                <span className="text-red-400 mt-1">•</span>
                                                {issue}
                                            </li>
                                        ))}
                                        {issues.length > 3 && (
                                            <li className="text-xs text-center text-gray-400 italic pt-2">
                                                + {issues.length - 3} more issues
                                            </li>
                                        )}
                                    </ul>
                                </div>

                                <button
                                    onClick={handleFix}
                                    disabled={isFixing}
                                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                                >
                                    {isFixing ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Fixing...
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="w-5 h-5" />
                                            Fix Mistakes
                                        </>
                                    )}
                                </button>
                            </div>
                        ) : (
                            <div className="py-4">
                                <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 0.5 }}
                                        className="h-full bg-green-500 rounded-full"
                                    />
                                </div>
                                <p className="text-sm text-green-600 font-medium mt-3">All clear!</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
