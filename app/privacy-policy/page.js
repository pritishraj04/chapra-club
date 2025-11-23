export const metadata = {
    title: 'Privacy Policy | Chapra Club',
};

export default function PrivacyPolicy() {
    return (
        <div className="container" style={{ padding: '60px 20px', maxWidth: '800px' }}>
            <h1 className="section-title">Privacy Policy</h1>
            <div style={{ lineHeight: '1.8', color: '#555' }}>
                <p style={{ marginBottom: '20px' }}>
                    At Chapra Club, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or interact with our services.
                </p>

                <h3 style={{ marginTop: '30px', marginBottom: '10px', color: 'var(--primary-color)' }}>Information We Collect</h3>
                <p style={{ marginBottom: '20px' }}>
                    We may collect personal information such as your name, email address, phone number, and property preferences when you fill out forms on our website or contact us directly.
                </p>

                <h3 style={{ marginTop: '30px', marginBottom: '10px', color: 'var(--primary-color)' }}>How We Use Your Information</h3>
                <p style={{ marginBottom: '20px' }}>
                    We use the information we collect to:
                </p>
                <ul style={{ listStyle: 'disc', paddingLeft: '20px', marginBottom: '20px' }}>
                    <li>Provide and improve our services.</li>
                    <li>Respond to your inquiries and requests.</li>
                    <li>Send you updates, newsletters, and promotional materials (you can opt-out at any time).</li>
                </ul>

                <h3 style={{ marginTop: '30px', marginBottom: '10px', color: 'var(--primary-color)' }}>Contact Us</h3>
                <p>
                    If you have any questions about this Privacy Policy, please contact us at info@chapraclub.com.
                </p>
            </div>
        </div>
    );
}
