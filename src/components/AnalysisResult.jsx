import { ScoreCard } from './ScoreCard';
import { IssueAccordion } from './IssueAccordion';
import { Download } from 'lucide-react';
import { motion } from 'framer-motion';

export function AnalysisResult({ results, onDownload }) {
    const { totalScore, checks } = results;
    const issuesCount = checks.reduce((acc, check) => acc + (check.issues ? check.issues.length : 0), 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
        >
            <ScoreCard score={totalScore} totalIssues={issuesCount} />

            <div className="space-y-4">
                {checks.map((check, index) => (
                    <IssueAccordion
                        key={index}
                        title={check.title}
                        status={check.status}
                        score={check.score}
                        issues={check.issues}
                        isPremium={check.isPremium}
                    />
                ))}
            </div>

            <div className="mt-8 sticky bottom-4">
                <button
                    onClick={onDownload}
                    className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-500/30 transition-all transform hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
                >
                    <Download className="w-5 h-5" />
                    Improve & Download Resume
                </button>
            </div>
        </motion.div>
    );
}
