import { Heart } from 'lucide-react';

export function Footer() {
    return (
        <footer className="w-full py-8 mt-auto border-t border-gray-100 bg-white">
            <div className="container-custom flex flex-col items-center justify-center gap-2 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                    Made with <Heart className="w-4 h-4 fill-red-500 text-red-500" /> by AI Agent
                </div>
                <p>© {new Date().getFullYear()} ATS Resume Checker. All rights reserved.</p>
            </div>
        </footer>
    );
}
