import Image from 'next/image';
import styles from './Amenities.module.css';

export default function Amenities() {
    return (
        <section className={styles.amenities}>
            <div className="container">
                <h2 className="section-title">Experience World-class Amenities</h2>
                <p className="section-subtitle">Designed for your wellness and entertainment</p>

                <div className={styles.grid}>
                    <div className={styles.card}>
                        <Image
                            src="/amenities-bg.png"
                            alt="Pool and Gym"
                            fill
                            className={styles.image}
                        />
                        <div className={styles.overlay}>
                            <h3 className={styles.cardTitle}>Wellness Center</h3>
                            <p className={styles.cardText}>State-of-the-art gym and infinity pool.</p>
                        </div>
                    </div>
                    <div className={styles.card}>
                        <Image
                            src="/hero-bg.png"
                            alt="Club House"
                            fill
                            className={styles.image}
                        />
                        <div className={styles.overlay}>
                            <h3 className={styles.cardTitle}>Club House</h3>
                            <p className={styles.cardText}>Exclusive lounge and event spaces.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
