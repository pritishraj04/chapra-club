"use client";

import styles from './NewsCarousel.module.css';

const newsItems = [
    {
        id: 1,
        date: 'NOV 20, 2025',
        title: 'Phase 2 Construction Begins',
        excerpt: 'We are excited to announce the groundbreaking of Phase 2, featuring new luxury apartments.'
    },
    {
        id: 2,
        date: 'NOV 15, 2025',
        title: 'Award for Best Design',
        excerpt: 'Chapra Club has been awarded the "Best Architectural Design" at the Real Estate Awards.'
    },
    {
        id: 3,
        date: 'NOV 10, 2025',
        title: 'New Amenities Opened',
        excerpt: 'The infinity pool and wellness center are now open for all residents and members.'
    },
    {
        id: 4,
        date: 'OCT 25, 2025',
        title: 'Community Event',
        excerpt: 'Join us for the annual winter gala dinner at the main clubhouse hall.'
    }
];

export default function NewsCarousel() {
    return (
        <section className={styles.carouselSection}>
            <div className="container">
                <h2 className="section-title">News & Updates</h2>
                <div className={styles.carouselContainer}>
                    {newsItems.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.date}>{item.date}</div>
                            <h3 className={styles.title}>{item.title}</h3>
                            <p className={styles.excerpt}>{item.excerpt}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
