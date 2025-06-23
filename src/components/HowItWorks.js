import React from 'react';

const steps = [
    { icon:'🗣️', title:'Consultation',    text:'Tell us what protection you need. We listen first.' },
    { icon:'📝', title:'Custom Plan',      text:'We design a strategy tailored to your property, team, or risks.' },
    { icon:'🚀', title:'Deployment & Support', text:'Our team implements, trains, and protects with precision.' },
];

export default function HowItWorks() {
    return (
        <section className="how container">
            {steps.map((s,i) =>
                <div className="step" key={i}>
                    <div style={{ fontSize:'2rem' }}>{s.icon}</div>
                    <h4>{s.title}</h4>
                    <p>{s.text}</p>
                </div>
            )}
        </section>
    );
}
