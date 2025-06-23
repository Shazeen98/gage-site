import React, { useState } from 'react';
import axios from 'axios';

export default function ContactUs() {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState(null);

    const handleChange = e => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await axios.post('/api/contact', form);
            setStatus('Message sent! We’ll be in touch.');
            setForm({ name: '', email: '', message: '' });
        } catch (err) {
            setStatus('Oops—something went wrong. Please try again.');
        }
    };

    return (
        <section className="container">
            <h1>Contact Us</h1>
            <form onSubmit={handleSubmit} style={{ maxWidth: 600 }}>
                <div>
                    <label>Name</label><br/>
                    <input name="name" value={form.name} onChange={handleChange} required />
                </div>
                <div>
                    <label>Email</label><br/>
                    <input type="email" name="email" value={form.email} onChange={handleChange} required />
                </div>
                <div>
                    <label>Message</label><br/>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5} required />
                </div>
                <button type="submit" className="btn" style={{ marginTop: '1rem' }}>Send Message</button>
            </form>
            {status && <p style={{ marginTop: '1rem' }}>{status}</p>}
        </section>
    );
}
