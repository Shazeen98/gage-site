import React from 'react';
import './TrustedBy.css';
import { motion } from 'framer-motion';

const logos = [
    'Adaaran-Vadoo-1-1.png', 'amilla.png', 'Athiriveli.jpg', 'emerald.png',
    'heritance.png', 'IFURU.png', 'kuda.jpg', 'MCB.png', 'mirihi.png',
    'movenpick.svg', 'raaya.png', 'robinson-club-gmbh-logo-vector.png', 'SAII.svg', 'sheraton.png',
    'soneva.png', 'TAJ.png', 'vakkaru.png', 'adaaranclubrannalhi.png', 'AlilaKothaifaru.jpg', 'aminoak.jpg',
    'apollotower.png', 'avanifares.png', 'hurawalhi.png', 'ministryofforeignaffairs.svg', 'ozenlife.jpg', 'parkhyatt.png',
    'somaldives.png', 'summerisland.png', 'thestandard.svg', 'thewestin.png',
];

export default function TrustedBy() {
    const allLogos = [...logos, ...logos];

    return (
        <div className="trusted-wrapper">
            <section className="trusted-marquee">
                <div className="trusted-content">
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.4 }}
                        viewport={{ once: true, amount: 0.5 }}
                        className="trustedby-title"
                    >
                        <h2>TRUSTED BY MALDIVES' TOP RESORTS, CORPORATES & INSTITUTIONS</h2>
                    </motion.div>
                    <div className="marquee-track">
                        {allLogos.map((file, i) => (
                            <div className="marquee-item" key={i}>
                                <img src={`/images/${file}`} alt={`Client logo ${i + 1}`} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
