import OtpForm from '@/components/OtpForm';

export const metadata = { title: 'Admin sign in | VM Power Systems', robots: { index: false } };

export default function AdminLogin() {
  return (
    <main className="admin container" style={{ maxWidth: 440 }}>
      <h1>Admin sign in</h1>
      <p>Only approved team emails receive a code.</p>
      <OtpForm purpose="admin" next="/admin" fields={[{ name: 'email', label: 'Email', type: 'email', autoComplete: 'email' }]} />
    </main>
  );
}
