'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MenuItem } from '@/lib/types';

interface HeaderClientProps {
  menuItems: MenuItem[];
  megamenus: {
    solutions: React.ReactNode;
    resources: React.ReactNode;
    company: React.ReactNode;
    whyRadius: React.ReactNode;
  };
}

export default function HeaderClient({ menuItems, megamenus }: HeaderClientProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleMenu = () => setIsOpen(!isOpen);
  
  const handleDropdownClick = (title: string) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  const getMegamenu = (title: string) => {
    const t = title.toLowerCase();
    if (t.includes('solutions')) return megamenus.solutions;
    if (t.includes('resources')) return megamenus.resources;
    if (t.includes('company')) return megamenus.company;
    if (t.includes('why radius')) return megamenus.whyRadius;
    return null;
  };

  return (
    <header className="site-header">
      <div className="container flex justify-between items-center py-4">
        <div className="logo">
          <Link href="/">
            <Image src="/logo.svg" alt="Radius OIS" width={150} height={40} className="h-10 w-auto" priority />
          </Link>
        </div>

        <nav className={`main-nav ${isOpen ? 'open' : ''}`}>
          <ul className="flex space-x-6">
            {menuItems.map((item) => {
              const mega = getMegamenu(item.title);
              const hasDropdown = item.children && item.children.length > 0 || mega;

              return (
                <li key={item.id} className={`menu-item ${hasDropdown ? 'has-dropdown' : ''}`}>
                  {hasDropdown ? (
                    <button 
                      className="nav-link"
                      onClick={() => handleDropdownClick(item.title)}
                    >
                      {item.title}
                    </button>
                  ) : (
                    <Link href={item.url.replace(process.env.NEXT_PUBLIC_SITE_URL || 'https://radius-ois.ai', '')} className="nav-link">
                      {item.title}
                    </Link>
                  )}
                  
                  {hasDropdown && activeDropdown === item.title && (
                    <div className="dropdown-menu megamenu-container active">
                      {mega ? mega : (
                        <ul>
                          {item.children?.map(child => (
                            <li key={child.id}>
                              <Link href={child.url.replace(process.env.NEXT_PUBLIC_SITE_URL || 'https://radius-ois.ai', '')}>
                                {child.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button className="mobile-toggle block md:hidden" onClick={toggleMenu}>
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>
    </header>
  );
}
