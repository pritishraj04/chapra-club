import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topSection}>
                    <div className={styles.logo}>
                        <span className={styles.logoIcon}>❖</span>
                        <span className={styles.logoText}>Chapra Club</span>
                    </div>
                    <div className={styles.tagline}>The Owner's Club</div>
                </div>

                <div className={styles.grid}>
                    <div className={styles.column}>
                        <h4>Department</h4>
                        <ul>
                            <li><Link href="#">Chapra Club</Link></li>
                            <li><Link href="#">Luxury Living</Link></li>
                            <li><Link href="#">Sustainability</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Exchange</h4>
                        <ul>
                            <li><Link href="#">Investment Interest</Link></li>
                            <li><Link href="#">Brochure</Link></li>
                            <li><Link href="#">Site Plans</Link></li>
                            <li><Link href="#">Floor Plans</Link></li>
                            <li><Link href="#">Gallery</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Important Links</h4>
                        <ul>
                            <li><Link href="#">Press & Media</Link></li>
                            <li><Link href="#">FAQs</Link></li>
                            <li><Link href="#">Specification</Link></li>
                            <li><Link href="#">Feedback</Link></li>
                            <li><Link href="/contact">Contact Us</Link></li>
                        </ul>
                    </div>
                    <div className={styles.column}>
                        <h4>Contact</h4>
                        <ul>
                            <li><Link href="mailto:info@chapraclub.com">info@chapraclub.com</Link></li>
                            <li><Link href="tel:+1234567890">+1 234 567 890</Link></li>
                        </ul>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <p>&copy; {new Date().getFullYear()} Chapra Club. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
