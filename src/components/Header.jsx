import { FileText } from 'lucide-react';
import { cn } from '../utils/cn';

export function Header({ className }) {
    return (
        <header className={cn("w-full bg-white border-b border-gray-100 py-4", className)}>
            <div className="container-custom flex items-center justify-between">
                <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
                    <div className="bg-primary/10 p-2 rounded-lg">
                        <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600">
                        ResumeChecker
                    </span>
                </div>
                <nav>
                    {/* Add nav items if needed later */}
                </nav>
            </div>
        </header>
    );
}
