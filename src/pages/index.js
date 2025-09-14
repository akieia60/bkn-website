import Head from 'next/head';
import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout>
      <Head>
        <title>BKN LLC - Systems that lenders trust and teams love</title>
        <meta name="description" content="Clean operations, finance ops hygiene, and automation for founders and brands." />
      </Head>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl font-bold mb-4">Systems that lenders trust, and teams love</h1>
        <p className="text-xl text-gray-600 mb-8">SOPs, dashboards, automations, and finance ops hygiene that withstand review.</p>
        <div className="flex gap-4">
          <a href="/contact" className="btn-primary">Book Strategy Call</a>
          <a href="/business-profile" className="btn-secondary">Request Vendor Terms Packet</a>
        </div>
      </section>
    </Layout>
  );
}
