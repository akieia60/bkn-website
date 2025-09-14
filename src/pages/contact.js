import Head from 'next/head';
import { useState } from 'react';
import Layout from '../components/Layout';

export default function Contact() {
  const [status, setStatus] = useState(null);
  async function onSubmit(e){
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    setStatus('Sending...');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const data = await res.json();
      setStatus(data.ok ? 'Message sent.' : data.error || 'Failed to send.');
      if(data.ok) e.currentTarget.reset();
    } catch (err) {
      setStatus('Failed to send.');
    }
  }
  return (
    <Layout>
      <Head><title>Contact - BKN LLC</title><meta name="description" content="Contact BKN LLC" /></Head>
      <section className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-6">Contact</h1>
        <form onSubmit={onSubmit} className="space-y-4" aria-label="Contact form">
          <input className="w-full border p-3 rounded-lg" name="name" placeholder="Your name" required aria-label="Name" />
          <input className="w-full border p-3 rounded-lg" name="company" placeholder="Company" aria-label="Company" />
          <input className="w-full border p-3 rounded-lg" name="role" placeholder="Role" aria-label="Role" />
          <input className="w-full border p-3 rounded-lg" type="email" name="email" placeholder="Your email" required aria-label="Email" />
          <input className="w-full border p-3 rounded-lg" name="phone" placeholder="Phone" aria-label="Phone" />
          <textarea className="w-full border p-3 rounded-lg" name="message" placeholder="Project goals" rows="6" required aria-label="Project goals" />
          <input className="w-full border p-3 rounded-lg" name="budget" placeholder="Budget range" aria-label="Budget range" />
          <input className="w-full border p-3 rounded-lg" name="timeline" placeholder="Timeline" aria-label="Timeline" />
          <label className="flex items-center gap-2 text-sm text-gray-700"><input type="checkbox" name="consent" required aria-label="Consent" /> I agree to the privacy policy.</label>
          <button className="btn-primary" type="submit">Send message</button>
          {status && <p className="text-sm text-gray-600">{status}</p>}
        </form>
        <div className="mt-10 space-y-2 text-gray-600">
          <p><strong>Business hours:</strong> Mon to Fri, 9:00 AM to 6:00 PM</p>
          <p><strong>Address:</strong> 9350 Wilshire Blvd, Suite 203, Beverly Hills, CA 90212</p>
          <div className="rounded-xl overflow-hidden border">
            <iframe title="Map to office" width="100%" height="300" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=9350+Wilshire+Blvd,+Suite+203,+Beverly+Hills,+CA+90212&output=embed"></iframe>
          </div>
        </div>
      </section>
    </Layout>
  );
}
