'use client';

import React, { useState, useEffect, useRef } from 'react';
import styles from './Navbar.module.css';
import Container from '../Container/Container';
import Button from '../Button/Button';
import { STORE_PHONE } from '../../data/products';

/**
 * AMORI Navbar Component dengan Interactive Dropdown & Instant Hover/Click
 * BEM Hierarchy:
 * - Block: .amori-nav
 * - Elements: .amori-nav__inner, .amori-nav__brand, .amori-nav__logo,
 *             .amori-nav__menu, .amori-nav__item, .amori-nav__link,
 *             .amori-nav__dropdown, .amori-nav__dropdown-item,
 *             .amori-nav__dropdown-icon, .amori-nav__dropdown-content,
 *             .amori-nav__dropdown-name, .amori-nav__dropdown-desc,
 *             .amori-nav__dropdown-badge, .amori-nav__arrow
 * - Modifiers: .amori-nav__link--active, .amori-nav__dropdown--visible,
 *              .amori-nav__dropdown--wide, .amori-nav__drawer--open
 */
export default function Navbar({
  cartCount = 2,
  activeLink = 'home',
  activeCategory = 'all',
  onSearchClick,
  onCartClick,
  onNavClick,
  onSelectCategory,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'cakes' | 'shop' | 'occasions' | null
  const [mobileAccordion, setMobileAccordion] = useState('cakes'); // default open di mobile agar langsung terlihat
  const navRef = useRef(null);

  // Kategori Menu Kue untuk Dropdown "Cakes ▾" (Sesuai Permintaan User: Cheese Cake, Fudgy Brownies, Tart Cake, dll)
  const cakeMenuItems = [
    {
      id: 'cheese-cake',
      name: 'Cheese Cake',
      desc: 'Basque burnt & creamy strawberry cheesecake',
      icon: '🧀',
      badge: 'CHEF PICK',
    },
    {
      id: 'fudgy-brownies',
      name: 'Fudgy Brownies',
      desc: 'Super fudgy brownies tart & Nutella Lotus',
      icon: '🍫',
      badge: 'FAVORIT',
    },
    {
      id: 'tart-cake',
      name: 'Tart Cake',
      desc: 'Strawberry shortcake & classic red velvet',
      icon: '🎂',
      badge: 'BEST SELLER',
    },
    {
      id: 'bento-cake',
      name: 'Bento Cake',
      desc: 'Vintage heart & minimalist Korean aesthetic',
      icon: '🍱',
      badge: 'TRENDING 🔥',
    },
    {
      id: 'cinnamon-roll',
      name: 'Cinnamon Roll',
      desc: 'Brioche cinnamon roll glaze & salted caramel',
      icon: '🥐',
      badge: null,
    },
    {
      id: 'donat',
      name: 'Artisan Donut',
      desc: 'Pink strawberry glaze & tiramisu bomboloni',
      icon: '🍩',
      badge: null,
    },
    {
      id: 'all',
      name: 'Semua Menu Kue',
      desc: 'Tampilkan seluruh koleksi menu AMORI Cake',
      icon: '🍰',
      badge: 'LIHAT SEMUA',
    },
  ];

  // Menu untuk "Shop ▾"
  const shopMenuItems = [
    { id: 'all', name: 'Semua Koleksi Kue', icon: '🍰', desc: 'Jelajahi seluruh varian kue kami' },
    { id: 'bestseller', name: 'Best Sellers', icon: '⭐', desc: 'Kue paling dicari & terlaris minggu ini' },
    { id: 'custom', name: 'Pesan Custom via WhatsApp', icon: '💬', desc: 'Konsultasi desain kue custom untuk acaramu' },
  ];

  // Menu untuk "Occasions ▾"
  const occasionsMenuItems = [
    { id: 'birthday', name: 'Birthday Cakes', icon: '🎉', desc: 'Kue ulang tahun meriah & bento cake' },
    { id: 'anniversary', name: 'Anniversary & Romantic', icon: '💖', desc: 'Vintage heart cake & red velvet' },
    { id: 'wedding', name: 'Wedding & Celebration', icon: '💍', desc: 'Kue pesta tart bertingkat' },
  ];

  // Tutup dropdown saat klik di luar
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (categoryId) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (onSelectCategory) {
      onSelectCategory(categoryId);
    }
    // Pastikan scroll langsung menuju katalog produk
    const el = document.getElementById('catalog-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleDropdown = (name, e) => {
    if (e) e.stopPropagation();
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  return (
    <header className={styles['amori-nav']} ref={navRef}>
      <Container>
        <div className={styles['amori-nav__inner']}>
          {/* Brand Logo */}
          <a
            href="#home"
            className={styles['amori-nav__brand']}
            onClick={() => {
              setOpenDropdown(null);
              setMobileMenuOpen(false);
            }}
          >
            <span className={styles['amori-nav__logo']}>
              Amori<span className={styles['amori-nav__logo-accent']}>Cake</span>
            </span>
            <span className={styles['amori-nav__tagline']}>BAKED WITH LOVE</span>
          </a>

          {/* Desktop Navigation Links (Hover + Click Support) */}
          <nav className={styles['amori-nav__menu']} aria-label="Main Navigation">
            {/* 1. Home */}
            <div className={styles['amori-nav__item']}>
              <a
                href="#home"
                className={`${styles['amori-nav__link']} ${activeLink === 'home' ? styles['amori-nav__link--active'] : ''}`}
                onClick={() => setOpenDropdown(null)}
              >
                Home
              </a>
            </div>

            {/* 2. Shop Dropdown */}
            <div
              className={styles['amori-nav__item']}
              onMouseEnter={() => setOpenDropdown('shop')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#catalog-section"
                className={`${styles['amori-nav__link']} ${openDropdown === 'shop' ? styles['amori-nav__link--active'] : ''}`}
                onClick={(e) => {
                  toggleDropdown('shop', e);
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Shop</span>
                <span className={styles['amori-nav__arrow']}>▾</span>
              </a>

              <div
                className={`${styles['amori-nav__dropdown']} ${openDropdown === 'shop' ? styles['amori-nav__dropdown--visible'] : ''}`}
              >
                <div className={styles['amori-nav__dropdown-header']}>
                  <span>PILIHAN BELANJA</span>
                </div>
                <div className={styles['amori-nav__dropdown-list']}>
                  {shopMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className={styles['amori-nav__dropdown-item']}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (item.id === 'custom') {
                          window.open(`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent('Halo AMORI Cake! 🍰 Saya mau order kue custom.')}`, '_blank');
                          setOpenDropdown(null);
                        } else {
                          handleCategoryClick(item.id);
                        }
                      }}
                    >
                      <span className={styles['amori-nav__dropdown-icon']}>{item.icon}</span>
                      <div className={styles['amori-nav__dropdown-content']}>
                        <div className={styles['amori-nav__dropdown-name']}>{item.name}</div>
                        <div className={styles['amori-nav__dropdown-desc']}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. CAKES DROPDOWN (Cheese cake, Fudgy brownies, Tart cake, dll) */}
            <div
              className={styles['amori-nav__item']}
              onMouseEnter={() => setOpenDropdown('cakes')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#catalog-section"
                className={`${styles['amori-nav__link']} ${openDropdown === 'cakes' || activeCategory !== 'all' ? styles['amori-nav__link--active'] : ''}`}
                onClick={(e) => {
                  toggleDropdown('cakes', e);
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Cakes</span>
                <span className={styles['amori-nav__arrow']}>▾</span>
              </a>

              {/* Mega Dropdown Card for Cakes */}
              <div
                className={`${styles['amori-nav__dropdown']} ${styles['amori-nav__dropdown--wide']} ${openDropdown === 'cakes' ? styles['amori-nav__dropdown--visible'] : ''}`}
              >
                <div className={styles['amori-nav__dropdown-header']}>
                  <span>KATEGORI KUE AMORI</span>
                  <span className={styles['amori-nav__dropdown-sub']}>
                    Klik kelompok kue untuk filter otomatis
                  </span>
                </div>

                <div className={styles['amori-nav__dropdown-grid']}>
                  {cakeMenuItems.map((cake) => {
                    const isSelected = activeCategory === cake.id;
                    return (
                      <div
                        key={cake.id}
                        className={`${styles['amori-nav__dropdown-item']} ${isSelected ? styles['amori-nav__dropdown-item--selected'] : ''}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCategoryClick(cake.id);
                        }}
                      >
                        <span className={styles['amori-nav__dropdown-icon']}>{cake.icon}</span>
                        <div className={styles['amori-nav__dropdown-content']}>
                          <div className={styles['amori-nav__dropdown-title-row']}>
                            <span className={styles['amori-nav__dropdown-name']}>{cake.name}</span>
                            {cake.badge && (
                              <span className={styles['amori-nav__dropdown-badge']}>
                                {cake.badge}
                              </span>
                            )}
                          </div>
                          <p className={styles['amori-nav__dropdown-desc']}>{cake.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className={styles['amori-nav__dropdown-footer']}>
                  <span>💡 <em>Klik menu di atas untuk memfilter tampilan kue di bawah secara instan.</em></span>
                </div>
              </div>
            </div>

            {/* 4. Occasions Dropdown */}
            <div
              className={styles['amori-nav__item']}
              onMouseEnter={() => setOpenDropdown('occasions')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <a
                href="#occasions"
                className={`${styles['amori-nav__link']} ${openDropdown === 'occasions' ? styles['amori-nav__link--active'] : ''}`}
                onClick={(e) => {
                  toggleDropdown('occasions', e);
                  const el = document.getElementById('occasions');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Occasions</span>
                <span className={styles['amori-nav__arrow']}>▾</span>
              </a>

              <div
                className={`${styles['amori-nav__dropdown']} ${openDropdown === 'occasions' ? styles['amori-nav__dropdown--visible'] : ''}`}
              >
                <div className={styles['amori-nav__dropdown-header']}>
                  <span>ACARA & MOMEN SPESIAL</span>
                </div>
                <div className={styles['amori-nav__dropdown-list']}>
                  {occasionsMenuItems.map((item) => (
                    <div
                      key={item.id}
                      className={styles['amori-nav__dropdown-item']}
                      onClick={(e) => {
                        e.stopPropagation();
                        const el = document.getElementById('occasions');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                        setOpenDropdown(null);
                      }}
                    >
                      <span className={styles['amori-nav__dropdown-icon']}>{item.icon}</span>
                      <div className={styles['amori-nav__dropdown-content']}>
                        <div className={styles['amori-nav__dropdown-name']}>{item.name}</div>
                        <div className={styles['amori-nav__dropdown-desc']}>{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* 5. About Us */}
            <div className={styles['amori-nav__item']}>
              <a
                href="#about"
                className={`${styles['amori-nav__link']} ${activeLink === 'about' ? styles['amori-nav__link--active'] : ''}`}
                onClick={() => {
                  setOpenDropdown(null);
                  const el = document.getElementById('about');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                About Us
              </a>
            </div>
          </nav>

          {/* Right Action (Direct WA Button & Mobile Toggle) */}
          <div className={styles['amori-nav__actions']}>
            {/* Direct WhatsApp Callout in Header */}
            <div className={styles['amori-nav__cta']}>
              <Button
                variant="whatsapp"
                size="sm"
                href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent('Halo AMORI Cake! 🍰 Saya ingin tanya menu kue hari ini.')}`}
                target="_blank"
                icon={
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                  </svg>
                }
              >
                Chat WA
              </Button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className={styles['amori-nav__toggle']}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Buka Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span className={`${styles['amori-nav__hamburger']} ${mobileMenuOpen ? styles['amori-nav__hamburger--open'] : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer with Always-Visible or Accordion Cakes */}
        <div className={`${styles['amori-nav__drawer']} ${mobileMenuOpen ? styles['amori-nav__drawer--open'] : ''}`}>
          <div className={styles['amori-nav__drawer-list']}>
            <a
              href="#home"
              className={styles['amori-nav__drawer-link']}
              onClick={() => setMobileMenuOpen(false)}
            >
              🏠 Home
            </a>

            {/* Mobile Cakes Section (Langsung tampil agar mudah diklik!) */}
            <div className={styles['amori-nav__drawer-accordion']}>
              <div className={styles['amori-nav__drawer-section-title']}>
                🎂 KELOMPOK KUE (KLIK MENU):
              </div>
              <div className={styles['amori-nav__drawer-submenu']}>
                {cakeMenuItems.map((cake) => (
                  <button
                    key={cake.id}
                    type="button"
                    className={`${styles['amori-nav__drawer-subitem']} ${activeCategory === cake.id ? styles['amori-nav__drawer-subitem--active'] : ''}`}
                    onClick={() => handleCategoryClick(cake.id)}
                  >
                    <span>{cake.icon} {cake.name}</span>
                    {cake.badge && <span className={styles['amori-nav__dropdown-badge']}>{cake.badge}</span>}
                  </button>
                ))}
              </div>
            </div>

            <a
              href="#occasions"
              className={styles['amori-nav__drawer-link']}
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById('occasions');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              🎉 Occasions
            </a>

            <a
              href="#about"
              className={styles['amori-nav__drawer-link']}
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById('about');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              ℹ️ About Us
            </a>
          </div>

          <div className={styles['amori-nav__drawer-footer']}>
            <Button
              variant="whatsapp"
              size="md"
              fullWidth
              href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent('Halo AMORI Cake! 🍰 Saya ingin order kue via WhatsApp.')}`}
              target="_blank"
              onClick={() => setMobileMenuOpen(false)}
            >
              Pesan Langsung via WhatsApp
            </Button>
          </div>
        </div>
      </Container>
    </header>
  );
}
