"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';

const slides = [
    {
        id: 1,
        src: "/hero-start.png",
        alt: "Chapra Club Night View"
    },
    {
        id: 2,
        src: "/hero-end.png",
        alt: "Chapra Club Day View"
    }
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000); // Change slide every 5 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className={styles.heroWrapper}>
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`${styles.slide} ${index === currentSlide ? styles.active : ''}`}
                >
                    <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        className={styles.image}
                        priority={index === 0}
                    />
                    <div className={styles.overlay}></div>
                </div>
            ))}

            <div className={styles.content}>
                <p className={styles.cursiveText}>experience The new</p>
                <h1 className={styles.metallicText}>
                    CHAPRA<br />CLUB
                </h1>
                <div className={styles.diamondDivider}>
                    <span>◆</span>
                </div>
                <p className={styles.footerText}>LIFESTYLE • COMMERCE • ENTERTAINMENT</p>
            </div>

            <div className={styles.indicators}>
                {slides.map((_, index) => (
                    <button
                        key={index}
                        className={`${styles.indicator} ${index === currentSlide ? styles.active : ''}`}
                        onClick={() => setCurrentSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
}
