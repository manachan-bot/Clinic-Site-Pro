import { Link } from "wouter";
import { Stethoscope, Facebook, Twitter, Instagram, Linkedin, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-primary p-2 rounded-lg">
                <Stethoscope className="w-5 h-5" />
              </div>
              <span className="text-xl font-heading font-bold">
                MediCare<span className="text-secondary">Plus</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Providing world-class healthcare with a compassionate touch. Our team of specialists is dedicated to your well-being.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="hover:text-primary transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Our Services</Link></li>
              <li><Link href="/doctors" className="hover:text-primary transition-colors">Find a Doctor</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-primary transition-colors">Cardiology</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Neurology</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Pediatrics</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Orthopedics</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Dental Care</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Medical Center Dr,<br />Health City, HC 90210</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>contact@medicareplus.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} MediCarePlus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
