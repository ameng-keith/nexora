'use client'
import Link from 'next/link';
import Image from 'next/image';
import { navItems } from '@/lib/constants/navItems';
import { useNavigation } from '@/hooks/useNavigation';
import HamburgerButton from './HamburgerButton';
import MobileNav from './MobileNav';

export default function Navbar() {
  const { menuOpen, toggleMenu, closeMenu } = useNavigation();
  return (
    <header className="rounded-[20px] bg-card mb-4" role="banner">
      <nav className="flex flex-row justify-between px-4 py-4 lg:px-10 lg:py-6 items-center md:flex-row md:items-center relative" aria-label="Main navigation">
        <Link
          href="/"
          className="flex flex-row gap-3 items-center group"
          aria-label="Go to homepage"
        >
          <div className="relative w-8 h-8 lg:w-9 lg:h-9 rounded-full overflow-hidden ring-1 ring-amber-400/40 group-hover:ring-amber-400 transition-all duration-300 shrink-0">
            <Image
              src="/avatar.png"
              alt="Nexora Lab Logo"
              fill
              sizes="36px"
              className="object-cover"
            />
          </div>
          <span className="text-xl lg:text-2xl uppercase font-bold tracking-wide">Nexora Lab</span>
        </Link>
        <HamburgerButton open={menuOpen} onClick={toggleMenu} />
        <ul className="hidden md:flex flex-row gap-20 list-none m-0 items-center">
          {navItems.map(({ href, label, title }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[1rem] uppercase font-light hover:opacity-80 transition-opacity"
                aria-label={label}
                prefetch={true}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
        <MobileNav open={menuOpen} closeMenu={closeMenu} />
      </nav>
    </header>
  );
}