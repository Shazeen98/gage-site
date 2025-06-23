import React from 'react';

const certs = ['cert1.png','cert2.png','cert3.png','cert4.png'];

export default function Certifications() {
    return (
        <section className="certs container">
            {certs.map((c,i) =>
                <img key={i} src={`/images/${c}`} alt="Certification logo" />
            )}
        </section>
    );
}
