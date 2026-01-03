import { cn } from '../utils/cn';

export function ScoreCard({ score, totalIssues }) {
    const getScoreColor = (s) => {
        if (s >= 90) return "text-emerald-500";
        if (s >= 70) return "text-amber-500";
        return "text-red-500";
    };

    const getBorderColor = (s) => {
        if (s >= 90) return "border-emerald-500";
        if (s >= 70) return "border-amber-500";
        return "border-red-500";
    };

    return (
        <div className={cn("bg-white rounded-xl border-t-4 shadow-sm p-6 flex items-center justify-between mb-6", getBorderColor(score))}>
            <div className="flex items-center gap-2">
                <h2 className="text-lg font-medium text-gray-700">Resume Score:</h2>
                <span className={cn("text-2xl font-bold", getScoreColor(score))}>
                    {score}/100
                </span>
            </div>
            <div className="text-gray-500 text-sm font-medium">
                {totalIssues} {totalIssues === 1 ? 'Issue' : 'Issues'}
            </div>
        </div>
    );
}
