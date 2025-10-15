'use client';
import Link from 'next/link';
import {
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  const quickLinks = [
    { name: 'Play', href: '/play' },
    { name: 'NFTs', href: '/nfts' },
    { name: 'My Profile', href: '/profile' },
  ];

  return (
    <footer className="bg-purple-950 text-white relative overflow-hidden">
      {/* Decorative Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_35%,rgba(168,85,247,0.1)_35%,rgba(168,85,247,0.1)_65%,transparent_65%),linear-gradient(-45deg,transparent_35%,rgba(147,51,234,0.1)_35%,rgba(147,51,234,0.1)_65%,transparent_65%)] bg-[length:20px_20px] opacity-10"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <img
                src="/assets/logo/fortuneforge-logo.png"
                alt="FortuneForge Logo"
                className="h-10 w-auto"
              />
              <span className="text-white font-semibold text-lg hidden sm:block">
                FortuneForge
              </span>
            </Link>
            <p className="text-purple-200 text-sm leading-relaxed">
              Forge your destiny through play.  
              Earn, collect, and trade unique NFTs in the  
              world of FortuneForge — where luck meets strategy.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-purple-900/60 backdrop-blur-lg border border-purple-300/30 rounded-full flex items-center justify-center hover:bg-purple-700/30 transition-colors duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-purple-300">Explore</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-purple-200 hover:text-white hover:translate-x-1 transform transition-all duration-300 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-purple-300">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-purple-300 mt-1 flex-shrink-0" />
                <p className="text-purple-200 text-sm">
                  FortuneForge HQ<br />
                  Mohali, Punjab, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-purple-300 flex-shrink-0" />
                <a
                  href="mailto:contact@fortuneforge.io"
                  className="text-purple-200 hover:text-white transition-colors duration-300 text-sm"
                >
                  contact@fortuneforge.io
                </a>
              </div>
            </div>
          </div>

          {/* Placeholder Column (optional for layout symmetry) */}
          <div className="space-y-4 hidden lg:block">
            <h3 className="text-lg font-semibold text-purple-300">Join the Game</h3>
            <p className="text-purple-200 text-sm">
              Sign up and start your adventure today.  
              Unlock exclusive NFT rewards as you play.
            </p>
            <Link
              href="/play"
              className="inline-block mt-2 px-6 py-2.5 bg-white/20 border border-white/30 rounded-xl font-semibold text-white hover:bg-white/30 transition-all duration-300"
            >
              Start Playing
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-purple-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <p className="text-purple-300 text-sm">
            © 2025 FortuneForge. All Rights Reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-purple-300 hover:text-white transition-colors duration-300 text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-purple-300 hover:text-white transition-colors duration-300 text-sm"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
