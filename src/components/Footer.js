import Link from 'next/link';
import { Building2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-serif">BKN LLC</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              BKN LLC builds lender ready operations for founders and brands. Systems that lenders trust and teams love.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div>9350 Wilshire Blvd, Suite 203, Beverly Hills, CA 90212</div>
              <div>(310) 596-7640</div>
              <div>admin@bknllc.com</div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Services</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div>Operations and Systems</div>
              <div>Finance Ops Readiness</div>
              <div>Creative and Media Ops</div>
              <div>Business Consulting</div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Industries</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <div>Entertainment and Music</div>
              <div>eCommerce and CPG</div>
              <div>Professional Services</div>
              <div>Real Estate Operations</div>
            </div>
          </div>
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <div className="space-y-2 text-sm text-gray-300">
              <Link href="/business-profile" className="block hover:text-white">Business Profile</Link>
              <Link href="/case-studies" className="block hover:text-white">Case Studies</Link>
              <Link href="/faq" className="block hover:text-white">FAQ</Link>
              <Link href="/contact" className="block hover:text-white">Contact</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-gray-400">
            © 2025 BKN LLC. All rights reserved. | NAICS: 541611 | D U N S: Available upon request
          </div>
          <div className="flex space-x-6 text-sm text-gray-400 mt-4 md:mt-0">
            <Link href="/legal/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/legal/terms" className="hover:text-white">Terms of Service</Link>
            <Link href="/legal/cookies" className="hover:text-white">Cookie Notice</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
