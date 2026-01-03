import { useState } from 'react';
import { ChevronDown, ChevronUp, Check, X, AlertTriangle, Crown, Sparkles } from 'lucide-react';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';
import { FixMistakesModal } from './FixMistakesModal';

export function IssueAccordion({ title, status, score, issues = [], isPremium = false }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [localIssues, setLocalIssues] = useState(issues);

    const handleIssueFix = () => {
        setLocalIssues([]);
        // In a real app, this would update the global state/score
    };

    // status: 'pass' | 'fail' | 'warning' | 'neutral'
    const getStatusIcon = () => {
        if (status === 'pass') return <Check className="w-5 h-5 text-emerald-500" />;
        if (status === 'fail') return <X className="w-5 h-5 text-red-500" />;
        if (status === 'warning') return <AlertTriangle className="w-5 h-5 text-amber-500" />;
        return <div className="w-5 h-5" />; // Spacer
    };

    const getBadgeColor = () => {
        if (score >= 80) return "bg-emerald-100 text-emerald-700";
        if (score >= 50) return "bg-amber-100 text-amber-700";
        return "bg-red-100 text-red-700";
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-3 overflow-hidden">
            <div
                className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-3">
                    {getStatusIcon()}
                    <span className="font-medium text-gray-700">{title}</span>
                    {score !== undefined && (
                        <span className={cn("text-xs px-2 py-0.5 rounded-full font-bold", getBadgeColor())}>
                            {score}%
                        </span>
                    )}
                    {isPremium && <Crown className="w-4 h-4 text-amber-400 fill-amber-400" />}
                </div>

                <div className="flex items-center gap-4">
                    {localIssues.length > 0 ? (
                        <span className="text-sm text-red-500 font-medium">{localIssues.length} issue{localIssues.length !== 1 && 's'}</span>
                    ) : issues.length > 0 ? (
                        <span className="text-sm text-emerald-500 font-medium flex items-center gap-1"><Check className="w-3 h-3" /> Fixed</span>
                    ) : null}
                    {isOpen ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="border-t border-gray-100 bg-gray-50/50"
                    >
                        <div className="p-4 space-y-3">
                            {localIssues.length === 0 ? (
                                <p className="text-sm text-gray-500 flex items-center gap-2">
                                    <Check className="w-4 h-4 text-emerald-500" /> No issues found. Great job!
                                </p>
                            ) : (
                                <>
                                    {localIssues.map((issue, idx) => (
                                        <div key={idx} className="text-sm text-gray-600 pl-8 relative">
                                            <span className="absolute left-2 top-2 w-1.5 h-1.5 bg-red-400 rounded-full" />
                                            {issue}
                                        </div>
                                    ))}

                                    <div className="mt-4 pl-4">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); setIsModalOpen(true); }}
                                            className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg text-sm font-semibold shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 transition-all flex items-center gap-2"
                                        >
                                            <Sparkles className="w-4 h-4" />
                                            Fix Mistakes
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <FixMistakesModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                issueType={title}
                issues={localIssues}
                onFix={handleIssueFix}
            />
        </div>
    );
}
