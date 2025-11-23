import Hero from '@/components/Hero';
import About from '@/components/About';
import Amenities from '@/components/Amenities';
import NewsCarousel from '@/components/NewsCarousel';

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Amenities />
            <NewsCarousel />
        </>
    );
}
