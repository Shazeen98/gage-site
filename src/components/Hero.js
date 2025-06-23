import React from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
    return (
        <section className="hero">
            <h2>YOUR SAFETY, OUR MISSION</h2>
            <p>
                GAGE protects what matters most — from elite security teams to advanced fire systems and life-saving first aid training.
            </p>

            <Link to="/contact-us">
                <button className="btn">TALK TO A SPECIALIST</button>
            </Link>

            <button className="btn" style={{ background: '#444', marginLeft: '1rem' }}>
                BROWSE ALL SERVICES
            </button>

            {/* background image overlay (optional) */}
            <img src="/images/hero.jpg" alt="Security team" />
        </section>
    );
}
