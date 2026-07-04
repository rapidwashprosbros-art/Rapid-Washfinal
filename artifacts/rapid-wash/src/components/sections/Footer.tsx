import React from 'react';
import logo from '@assets/2ea3760a-7354-42e7-81cf-b17f298aa9c1_RapidWashLogo_1783189551447.png';
import { Phone, Mail, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-20 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-3 gap-12 md:gap-8 mb-16">
          
          {/* Col 1 */}
          <div>
            <img 
              src={logo} 
              alt="Rapid Wash Logo" 
              className="h-12 mb-6 brightness-0 invert opacity-90"
            />
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Professional pressure washing serving Smith County, TN and surrounding areas. We restore your property's beauty safely and effectively.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact Us</h4>
            <div className="space-y-4 text-slate-300">
              <a href="tel:6293011813" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Phone className="w-5 h-5 text-primary" />
                <span>(629) 301-1813</span>
              </a>
              <a href="mailto:rapidwashprosbros@gmail.com" className="flex items-center gap-3 hover:text-primary transition-colors">
                <Mail className="w-5 h-5 text-primary" />
                <span>rapidwashprosbros@gmail.com</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                <span>Smith County, TN &<br/>Surrounding Areas</span>
              </div>
            </div>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Quick Links</h4>
            <div className="flex flex-col space-y-3 text-slate-300">
              <a href="#quote" className="hover:text-primary transition-colors w-fit">Get a Free Quote</a>
              <a href="#services" className="hover:text-primary transition-colors w-fit">Our Services</a>
              <a href="#portfolio" className="hover:text-primary transition-colors w-fit">Before & After</a>
              <a href="#reviews" className="hover:text-primary transition-colors w-fit">Customer Reviews</a>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400 text-sm">
          <p>© {new Date().getFullYear()} Rapid Wash. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Locally owned and operated in Tennessee.
          </p>
        </div>
      </div>
    </footer>
  );
}
