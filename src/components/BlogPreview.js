import React from 'react';

const posts = [
    { title:'How to Prepare Your Team for a Fire Emergency', image:'blog1.jpg', link:'#' },
    { title:'Why Regular First Aid Training Saves Lives',      image:'blog2.jpg', link:'#' },
    { title:'The Benefits of 24/7 Surveillance for Businesses',image:'blog3.jpg', link:'#' },
];

export default function BlogPreview() {
    return (
        <section className="blog-preview container">
            {posts.map((p,i) =>
                <a key={i} href={p.link}>
                    <img src={`/images/${p.image}`} alt={p.title} style={{ width:'100%', borderRadius:4 }} />
                    <h4>{p.title}</h4>
                </a>
            )}
        </section>
    );
}
