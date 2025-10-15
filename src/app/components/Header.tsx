'use client';
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';

const navItems = [
  { name: 'Play', href: '/play' },
  { name: 'NFTs', href: '/nfts' },
  { name: 'My Profile', href: '/profile' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="absolute z-50 w-full">
      <div className="px-6 mx-auto max-w-7xl">
        <div className="mt-4 sm:mt-4 md:mt-6 lg:mt-8 rounded-2xl bg-purple-900/80 backdrop-blur-xl border border-purple-300/40 shadow-md transition-all duration-500">
          <div className="flex justify-between items-center h-16 lg:h-20 px-6">
            {/* Logo / Brand */}
            <Link href="/" className="relative z-10 flex items-center space-x-3">
              <Image
                src="/assets/logo/fortuneforge-logo.png"
                alt="FortuneForge Logo"
                width={140}
                height={40}
                className="h-10 w-auto object-contain"
              />
              <span className="text-white text-xl font-semibold hidden sm:block">
                FortuneForge
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-2">
              {navItems.map(({ name, href }) => (
                <Link
                  key={name}
                  href={href}
                  className="px-4 py-2 rounded-xl font-medium text-white/90 hover:text-purple-300 transition-all duration-300"
                >
                  {name}
                </Link>
              ))}
              <Link
                href="/connect-wallet"
                className="ml-4 px-6 py-2.5 rounded-xl font-semibold shadow-lg bg-white/20 border border-white/30 backdrop-blur-md text-white hover:bg-white/30 transition-all duration-300"
              >
                Connect Wallet
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-white rounded-xl transition-all duration-300"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden bg-purple-900/90 backdrop-blur-xl border-t border-purple-400/20 px-4 py-6 rounded-b-2xl">
              <div className="space-y-2">
                {navItems.map(({ name, href }) => (
                  <Link
                    key={name}
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-white rounded-xl font-medium hover:bg-white/10 transition-all duration-300"
                  >
                    {name}
                  </Link>
                ))}
                <Link
                  href="/connect-wallet"
                  onClick={() => setIsOpen(false)}
                  className="block mt-4 text-center bg-white/20 border border-white/30 backdrop-blur-md text-white px-4 py-3 rounded-xl font-semibold hover:bg-white/30 transition-all duration-300 shadow-lg"
                >
                  Connect Wallet
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
