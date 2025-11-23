import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
    title: 'Chapra Club | Luxury Real Estate',
    description: 'Experience the new Chapra Club - A lifestyle connected to entertainment and luxury.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                <link href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Great+Vibes&display=swap" rel="stylesheet" />
            </head>
            <body>
                <Navbar />
                <main style={{ minHeight: 'calc(100vh - 400px)' }}>
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
