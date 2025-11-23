export const metadata = {
    title: 'Contact Us | Chapra Club',
};

export default function Contact() {
    return (
        <div className="container" style={{ padding: '60px 20px' }}>
            <h1 className="section-title">Contact Us</h1>
            <p className="section-subtitle">Get in touch with our team for inquiries and viewings.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '50px', marginTop: '40px' }}>
                <div>
                    <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>Get in Touch</h3>
                    <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <input
                            type="text"
                            placeholder="Your Name"
                            style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px' }}
                        />
                        <textarea
                            placeholder="Message"
                            rows="5"
                            style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical' }}
                        ></textarea>
                        <button type="submit" className="btn">Send Message</button>
                    </form>
                </div>

                <div>
                    <h3 style={{ marginBottom: '20px', color: 'var(--primary-color)' }}>Contact Information</h3>
                    <div style={{ marginBottom: '30px', lineHeight: '1.8', color: '#555' }}>
                        <p><strong>Address:</strong><br />123 Luxury Lane, Real Estate District,<br />City, Country 12345</p>
                        <p style={{ marginTop: '20px' }}><strong>Phone:</strong><br />+1 234 567 890</p>
                        <p style={{ marginTop: '20px' }}><strong>Email:</strong><br />info@chapraclub.com</p>
                    </div>

                    <div style={{ height: '300px', background: '#eee', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
                        Map Placeholder
                    </div>
                </div>
            </div>
        </div>
    );
}
