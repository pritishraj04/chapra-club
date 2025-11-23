import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
    return (
        <section className={styles.about}>
            <div className="container">
                <div className={styles.logo}>❖ CHAPRA CLUB</div>
                <p className={styles.text}>
                    "We create spaces that enrich everyday life, and build community sustainably and harmoniously.
                    This is about your home with comfort in luxury."
                </p>
                <Link href="/about" className={styles.link}>
                    View More
                </Link>
            </div>
        </section>
    );
}
