import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

const stats = [
    { label: 'Years of Experience', value: 10,  suffix: '+' },
    { label: 'Satisfied Clients',      value: 100, suffix: '+' },
    { label: 'Successful Projects',    value: 150, suffix: '+' },
];

export default function Stats() {
    // will trigger once when 30% of the section is visible
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

    return (
        <section className="stats container" ref={ref}>
            {stats.map(({ label, value, suffix }) => (
                <div className="stat" key={label}>
                    <h3>
                        {inView
                            ? <CountUp end={value} suffix={suffix} duration={1.5} />
                            : `0${suffix}`
                        }
                    </h3>
                    <p>{label}</p>
                </div>
            ))}
        </section>
    );
}
