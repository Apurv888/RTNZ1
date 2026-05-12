import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-orange-500 text-white pt-16 pb-8 border-t-[12px] border-yellow-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <a href="#home" className="flex items-center space-x-2 bg-white inline-block p-4 rounded-3xl w-[120px]">
              <Logo className="w-full" />
            </a>
            <p className="text-sm leading-relaxed font-bold text-white max-w-[250px]">
              Professional NZTA approved driving instruction across South Auckland. Helping you navigate the road to freedom safely.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-black mb-6 text-yellow-300 uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-4 text-sm font-bold uppercase tracking-wider">
              <li><a href="#home" className="hover:text-yellow-200 transition-colors flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-3"></span> Home</a></li>
              <li><a href="#about" className="hover:text-yellow-200 transition-colors flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-3"></span> About Us</a></li>
              <li><a href="#pricing" className="hover:text-yellow-200 transition-colors flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-3"></span> Pricing</a></li>
              <li><a href="#faq" className="hover:text-yellow-200 transition-colors flex items-center"><span className="w-2 h-2 rounded-full bg-yellow-400 mr-3"></span> FAQs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-black mb-6 text-yellow-300 uppercase tracking-widest">Customer Care</h3>
            <ul className="space-y-4 text-sm font-bold">
              <li className="flex items-center space-x-4">
                <div className="bg-orange-600 p-2.5 rounded-full"><Phone className="w-4 h-4 text-white" /></div>
                <a href="tel:+64224300100" className="hover:text-yellow-200 transition-colors text-base tracking-widest">+64 224 300 100</a>
              </li>
              <li className="flex items-center space-x-4">
                <div className="bg-orange-600 p-2.5 rounded-full"><Mail className="w-4 h-4 text-white" /></div>
                <a href="mailto:info@rtnz.nz" className="hover:text-yellow-200 transition-colors text-base tracking-wider">info@rtnz.nz</a>
              </li>
              <li className="flex items-start space-x-4">
                <div className="bg-orange-600 p-2.5 rounded-full mt-1.5"><MapPin className="w-4 h-4 text-white" /></div>
                <span className="leading-relaxed text-base tracking-wide">South Auckland<br/>(Manukau, Flat Bush)</span>
              </li>
            </ul>
          </div>

          {/* Secure / Payment */}
          <div>
            <h3 className="text-xl font-black mb-6 text-yellow-300 uppercase tracking-widest">Secure Payments</h3>
            <p className="text-sm font-bold text-white mb-6 leading-relaxed">
              Your security matters. Our platform ensures your details are safeguarded.
            </p>
            <div className="flex gap-3">
               <div className="h-10 w-16 bg-white rounded-lg flex items-center justify-center font-black text-blue-900 text-xs shadow-inner">VISA</div>
               <div className="h-10 w-16 bg-white rounded-lg flex items-center justify-center font-black text-red-600 text-[10px] text-center leading-tight shadow-inner">MASTER<br/>CARD</div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-orange-400/50 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-xs font-bold text-white/90 tracking-wide uppercase">
          <p>Copyright © {new Date().getFullYear()} RTNZ Driving School. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
