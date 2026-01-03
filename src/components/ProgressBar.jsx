import { cn } from '../utils/cn';

export function ProgressBar({ value, max = 100, className, colorClass = "bg-primary" }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={cn("h-2 w-full bg-gray-100 rounded-full overflow-hidden", className)}>
            <div
                className={cn("h-full transition-all duration-500 ease-out rounded-full", colorClass)}
                style={{ width: `${percentage}%` }}
            />
        </div>
    );
}
