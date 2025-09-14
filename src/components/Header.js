import { useState } from 'react';
import Link from 'next/link';
import { Building2, Menu, X, ArrowRight } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const nav = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Industries', href: '/industries' },
    { name: 'About', href: '/about' },
    { name: 'Business Profile', href: '/business-profile' },
    { name: 'Case Studies', href: '/case-studies' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contact', href: '/contact' },
  ];
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
              <Building2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900 font-serif">BKN LLC</div>
              <div className="text-xs text-gray-600 font-medium">OPERATIONS CONSULTING</div>
            </div>
          </Link>
          <nav className="hidden lg:flex items-center space-x-1">
            {nav.map((i) => (
              <Link key={i.name} href={i.href} className="px-4 py-2 rounded-lg font-medium transition-all duration-200 text-gray-700 hover:bg-gray-50 hover:text-gray-900">{i.name}</Link>
            ))}
          </nav>
          <div className="hidden lg:flex items-center space-x-4">
            <Link href="/contact" className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
              <span>Book Strategy Call</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <button className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-200 py-4">
            <div className="space-y-2">
              {nav.map((i) => (
                <Link key={i.name} href={i.href} className="block px-4 py-3 rounded-lg font-medium text-gray-700 hover:bg-gray-50 transition-colors" onClick={() => setMobileMenuOpen(false)}>{i.name}</Link>
              ))}
              <Link href="/contact" className="w-full mt-4 block text-center px-4 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">Book Strategy Call</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
