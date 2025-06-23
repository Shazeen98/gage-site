import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

const navItems = [
    { to: '/about-us',       label: 'ABOUT US' },
    { to: '/gage-security',  label: 'GAGE SECURITY' },
    { to: '/gage-fire-safety', label: 'GAGE FIRE SAFETY' },
    { to: '/gage-training',  label: 'GAGE TRAINING' },
    { to: '/careers',        label: 'CAREERS' },
    { to: '/news-and-blog',  label: 'NEWS & BLOG' },
    { to: '/contact-us',     label: 'CONTACT US' },
];

export default function Header() {
    return (
        <header className="header-nav">
            <div className="header-wrapper container">
                {/* Logo */}
                <Link to="/" className="header-logo">GAGE</Link>

                {/* Nav links */}
                <nav className="nav-menu">
                    {navItems.map(item => (
                        <Link key={item.to} to={item.to} className="nav-item">
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* CTA */}
                <Link to="/contact-us" className="cta-btn">
                    TALK TO A SPECIALIST →
                </Link>
            </div>
        </header>
    );
}
