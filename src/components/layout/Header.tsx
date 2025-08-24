'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';

  return (
    <header className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
      <div className="flex items-center space-x-2">
        <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
          <Image 
            src="/logo.png" 
            alt="UpCommerce Logo" 
            width={32} 
            height={32}
            className="rounded"
          />
          <span className="text-xl font-bold text-black">UpCommerce</span>
        </Link>
      </div>
      
      <nav className="hidden md:flex items-center space-x-8">
        {isHomePage ? (
          <>
            <a href="#features" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Features</a>
            <a href="#pricing" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Pricing</a>
            <a href="#about" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">About</a>
            <a href="#contact" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Contact</a>
          </>
        ) : (
          <>
            <Link href="/#features" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Features</Link>
            <Link href="/#pricing" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Pricing</Link>
            <Link href="/#about" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">About</Link>
            <Link href="/#contact" className="text-gray-700 hover:text-teal-500 hover:scale-105 transition-all duration-300 hover:shadow-[0_0_20px_rgba(20,184,166,0.3)] px-2 py-1 rounded">Contact</Link>
          </>
        )}
      </nav>
      
      <a href="/join-waitlist" className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 rounded-lg transition-colors inline-block">
        Join the Waitlist
      </a>
    </header>
  );
}
