import React from 'react';

const links = ['ABOUT US','CAREERS','NEWS AND BLOG','CONTACT US','GAGE SECURITY','GAGE FIRE SAFETY','GAGE TRAINING','PRIVACY POLICY'];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-links">
                    {links.map(l => <a key={l} href="#">{l}</a>)}
                </div>
                <p>© 2025 Gage Pvt Ltd | H. Noomuraka, 1st Floor Hadheebeemagu, Malé, Maldives | +960 3304055 | info@gage.com.mv</p>
            </div>
        </footer>
    );
}
