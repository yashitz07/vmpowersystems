export const metadata = { title: 'Thank You – VM Power Systems', robots: { index: false } };

export default function ThankYou() {
  return (
    <main className="pd-hero" style={{ minHeight: '100vh', textAlign: 'center' }}>
      <div className="container">
        <h1>Request Received</h1>
        <p>Thank you. Our team will review your details and contact you.</p>
        <a className="btn btn-gold" href="/">Back to Home</a>
      </div>
    </main>
  );
}
