"use client";

import { useState } from 'react';
import Image from 'next/image';
import styles from './FloorPlanViewer.module.css';

export default function FloorPlanViewer({ plans }) {
    const [activePlan, setActivePlan] = useState(plans[0]);

    return (
        <div className={styles.container}>
            <div className={styles.tabs}>
                {plans.map((plan) => (
                    <button
                        key={plan.name}
                        className={`${styles.tab} ${activePlan.name === plan.name ? styles.activeTab : ''}`}
                        onClick={() => setActivePlan(plan)}
                    >
                        {plan.name}
                    </button>
                ))}
            </div>
            <div className={styles.viewer}>
                <div className={styles.imageContainer}>
                    <Image
                        src={activePlan.image}
                        alt={`${activePlan.name} Floor Plan`}
                        fill
                        className={styles.image}
                    />
                </div>
            </div>
        </div>
    );
}
