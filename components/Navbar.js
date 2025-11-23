"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FaBars, FaTimes } from 'react-icons/fa';
import { BsDiamondFill } from 'react-icons/bs'; // Placeholder logo icon
import styles from './Navbar.module.css';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            <div className={styles.container}>
                <Link href="/" className={styles.logoLink}>
                    <BsDiamondFill className={styles.logoIcon} />
                    <div className={styles.logoText}>
                        Chapra<br />Club
                    </div>
                </Link>

                <button className={styles.mobileMenuBtn} onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </button>

                <div className={`${styles.navLinks} ${isMobileMenuOpen ? styles.open : ''}`}>
                    <Link href="/about" className={styles.link}>About Chapra Club</Link>
                    <Link href="/news" className={styles.link}>News & Updates</Link>
                    <Link href="/amenities" className={styles.link}>Amenities</Link>
                    <Link href="/properties" className={styles.link}>Bookings</Link>
                    <Link href="/downloads" className={styles.link}>Downloads</Link>
                    <Link href="/contact" className={styles.link}>Contact Us</Link>
                </div>
            </div>
        </nav>
    );
}
