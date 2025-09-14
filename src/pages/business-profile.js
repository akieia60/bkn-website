import Head from 'next/head';
import Layout from '../components/Layout';

export default function Page() {
  return (
    <Layout>
      <Head><title>Business profile for lenders and vendors</title><meta name="description" content="Underwriter friendly profile" /></Head>
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold mb-6">Business profile for lenders and vendors</h1>
        <div className="space-y-2 text-gray-800">
          <p><strong>Legal name:</strong> BKN LLC</p>
          <p><strong>Entity and state:</strong> LLC, [STATE]</p>
          <p><strong>Commercial address:</strong> 9350 Wilshire Blvd, Suite 203, Beverly Hills, CA 90212</p>
          <p><strong>Phone and email:</strong> (310) 596-7640, admin@bknllc.com</p>
          <p><strong>Website:</strong> https://bknllc.com</p>
          <p><strong>NAICS:</strong> 541611, Management Consulting</p>
          <p><strong>D U N S:</strong> Available upon request</p>
          <p><strong>EIN:</strong> [••••1234]</p>
          <p><strong>Founded:</strong> [YYYY]</p>
          <p><strong>Ownership:</strong> Privately held</p>
        </div>
        <div className="mt-8 space-y-2">
          <p>Bank and trade references available upon request.</p>
          <p>Payment terms Net 15 or Net 30 as agreed.</p>
          <div className="flex gap-3 mt-4">
            <a className="btn-secondary" href="/w9.pdf" download>Download W 9</a>
            <a className="btn-secondary" href="/capability.pdf" download>Download Capability Statement</a>
          </div>
          <p className="text-sm text-gray-600 mt-6">BKN LLC is a consulting and services firm, not a lender.</p>
        </div>
      </section>
    </Layout>
  );
}
