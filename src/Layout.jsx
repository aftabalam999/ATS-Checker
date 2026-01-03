import { Header } from './components/Header';
import { Footer } from './components/Footer';

export function Layout({ children }) {
    return (
        <div className="min-h-screen flex flex-col font-sans antialiased text-gray-900 bg-gradient-to-b from-gray-50 to-white">
            <Header />
            <main className="flex-1 container-custom py-12">
                {children}
            </main>
            <Footer />
        </div>
    );
}
