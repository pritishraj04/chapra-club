import Link from 'next/link';
import Image from 'next/image';
import styles from './PropertyCard.module.css';

export default function PropertyCard({ property }) {
    return (
        <div className={styles.card}>
            <div className={styles.imageContainer}>
                <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    className={styles.image}
                />
            </div>
            <div className={styles.content}>
                <h3 className={styles.title}>{property.title}</h3>
                <div className={styles.price}>{property.price}</div>
                <div className={styles.details}>
                    <span>{property.beds} Beds</span>
                    <span>•</span>
                    <span>{property.baths} Baths</span>
                    <span>•</span>
                    <span>{property.area} sqft</span>
                </div>
                <Link href={`/properties/${property.id}`} className={styles.link}>
                    View Details
                </Link>
            </div>
        </div>
    );
}
