'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav style={{ display: 'flex', gap: '20px', padding: '10px', backgroundColor: '#333' }}>
      <Link href="/" style={{ color: pathname === '/' ? 'yellow' : 'white' }}>Home</Link>
      <Link href="/about" style={{ color: pathname === '/about' ? 'yellow' : 'white' }}>About</Link>
      <Link href="/contact" style={{ color: pathname === '/contact' ? 'yellow' : 'white' }}>Contact</Link>
    </nav>
  );
}
