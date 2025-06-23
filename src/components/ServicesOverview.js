// src/components/ServicesOverview.js
import React, { useState } from 'react';

const services = [
    {
        key: 'security',
        label: 'GAGE SECURITY',
        features: [
            'Armed/Unarmed Guards',
            '24/7 Patrol & Monitoring',
            'Surveillance & Intrusion Alerts',
        ],
        color: '#000'
    },
    {
        key: 'fire',
        label: 'GAGE FIRE SAFETY',
        features: [
            'Fire Alarms',
            'Sprinkler Systems',
            'Emergency Planning & Drills',
        ],
        color: '#c0392b'
    },
    {
        key: 'training',
        label: 'GAGE TRAINING',
        features: [
            'First Aid & CPR',
            'Fire Safety Training',
            'Custom Emergency Response'
        ],
        color: '#273c75'
    }
];

export default function ServicesOverview() {
    const [selected, setSelected] = useState('security');
    const current = services.find(s => s.key === selected);

    return (
        <section
            className="services-overview container"
            style={{ display: 'flex', gap: '2rem', margin: '4rem 0' }}
        >
            {/* Left column */}
            <div className="services-overview__left" style={{ flex: 1 }}>
                {/* Big card */}
                <div
                    className="service-card"
                    style={{
                        background: current.color,
                        color: '#fff',
                        borderRadius: '8px',
                        padding: '2rem',
                        position: 'relative',
                        overflow: 'visible'
                    }}
                >
                    <h3 style={{ margin: 0, marginBottom: '1rem' }}>
                        {current.label}
                    </h3>
                    <ul style={{ listStyle: 'disc inside', lineHeight: '1.6' }}>
                        {current.features.map((f,i) => <li key={i}>{f}</li>)}
                    </ul>
                    <img
                        src="/images/gage-logo-white.png"
                        alt="GAGE"
                        style={{
                            position: 'absolute',
                            top: '1rem',
                            right: '1rem',
                            maxHeight: '60px',
                            opacity: 0.8
                        }}
                    />
                </div>

                {/* Tabs */}
                <div className="service-tabs" style={{ marginTop: '1rem' }}>
                    {services.map(s => (
                        <button
                            key={s.key}
                            // both click *and hover* will select
                            onClick={() => setSelected(s.key)}
                            onMouseEnter={() => setSelected(s.key)}
                            onFocus={() => setSelected(s.key)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                marginTop: '0.5rem',
                                background: s.color,
                                color: '#fff',
                                border: 'none',
                                borderRadius: '8px',
                                opacity: s.key === selected ? 1 : 0.7,
                                cursor: 'pointer'
                            }}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Right column unchanged */}
            <div
                className="services-overview__right"
                style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
            >
                <h2>COMPLETE PROTECTION UNDER ONE ROOF</h2>
                <p>
                    Whether you’re safeguarding a hotel, equipping your team with first aid,
                    or fire-proofing your property — GAGE is your all-in-one partner.
                </p>
                <a href="/contact-us" style={{ marginTop: '1rem', fontStyle: 'italic' }}>
                    Explore Our Solutions →
                </a>
            </div>
        </section>
    );
}
