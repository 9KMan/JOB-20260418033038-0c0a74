'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Briefcase, Menu, X, User, LogOut } from 'lucide-react';
import clsx from 'clsx';

const navigation = [
  { name: 'Jobs', href: '/jobs' },
  { name: 'Dashboard', href: '/dashboard' },
  { name: 'AI Agent', href: '/agent' },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAuthenticated] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-fintech-dark/95 backdrop-blur-sm border-b border-fintech-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-accent-500 rounded-lg flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Finjobsly</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-gray-300 hover:text-white transition-colors font-medium"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <button className="p-2 text-gray-300 hover:text-white transition-colors">
                  <User className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-300 hover:text-white transition-colors">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-gray-300 hover:text-white transition-colors font-medium px-4 py-2"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 text-gray-300"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      <div className={clsx('md:hidden border-t border-fintech-border', isOpen ? 'block' : 'hidden')}>
        <div className="px-4 py-4 space-y-3">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="block text-gray-300 hover:text-white transition-colors font-medium py-2"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-fintech-border flex flex-col gap-3">
            <Link href="/login" className="text-gray-300 hover:text-white transition-colors font-medium py-2">
              Log in
            </Link>
            <Link
              href="/signup"
              className="bg-accent-500 hover:bg-accent-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors text-center"
            >
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}