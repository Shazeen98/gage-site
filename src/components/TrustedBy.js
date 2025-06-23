import React from 'react';

const logos = [
    'logo1.png','logo2.png','logo3.png','logo4.png','logo5.png','logo6.png','logo7.png'
];

export default function TrustedBy() {
    return (
        <section className="trusted container">
            {logos.map((file,i) =>
                <img key={i} src={`/images/${file}`} alt="Client logo" />
            )}
        </section>
    );
}
