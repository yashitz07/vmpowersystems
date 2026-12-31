import OtpForm from '@/components/OtpForm';
import SiteEffects from '@/components/SiteEffects';
import SiteFooter from '@/components/SiteFooter';
import SiteHeader from '@/components/SiteHeader';

export const metadata = { title: 'Verify Your Details | VM Power Systems', robots: { index: false } };

export default function VerifyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="pd-hero">
          <div className="container pd-narrow" style={{ maxWidth: 520 }}>
            <div id="designForm">
              <h1 style={{ fontSize: '1.6rem', color: 'var(--navy)' }}>Verify your details</h1>
              <p>Verify your company email to open the Free Panel Design request.</p>
              <OtpForm purpose="visitor" next="/free-electrical-panel-design#request" fields={[
                { name: 'email', label: 'Company Email', type: 'email', autoComplete: 'email' },
                { name: 'mobile', label: 'Mobile Number', type: 'tel', autoComplete: 'tel', placeholder: '98765 43210' },
                { name: 'gst', label: 'Company GST No', type: 'text', autoComplete: 'off' }
              ]} />
              <p className="privacy">Your details are saved to verify you and respond to your enquiry.</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <SiteEffects />
    </>
  );
}
