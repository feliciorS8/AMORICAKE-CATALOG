'use client';

import React, { useState, useMemo } from 'react';
import styles from './page.module.css';

// 4 Komponen Utama Design System + Modal (BEM Reusable)
import { Button, Badge, Card, Input, Container, Modal } from '../components';
import Navbar from '../components/Navbar/Navbar';

// Data Produk Kue & Konfigurasi Toko
import { products, cakeCategories, STORE_PHONE } from '../data/products';
import { tokens } from '../tokens/tokens';

export default function Home() {
  // State Interaktif
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState(new Set());
  const [cartCount, setCartCount] = useState(2);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // State Modal Detail Produk
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenDetail = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const handleCloseDetail = () => {
    setIsModalOpen(false);
  };

  // Filter Produk Sesuai Kategori dan Pencarian
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      const matchCategory =
        activeCategory === 'all' || item.categoryId === activeCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // Pisahkan untuk Best Sellers dan Trending Section
  const bestSellers = useMemo(() => {
    if (activeCategory !== 'all' || searchQuery.trim() !== '') {
      return filteredProducts;
    }
    return products.filter((p) => p.isBestSeller);
  }, [filteredProducts, activeCategory, searchQuery]);

  const trendingProducts = useMemo(() => {
    if (activeCategory !== 'all' || searchQuery.trim() !== '') {
      return [];
    }
    return products.filter((p) => p.isTrending);
  }, [activeCategory, searchQuery]);

  // Cari data kategori yang sedang aktif
  const currentCategory = cakeCategories.find((c) => c.id === activeCategory);

  // Handler Wishlist
  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  // Handler WhatsApp Order Langsung
  const handleWhatsAppOrder = (product) => {
    const text = `Halo AMORI Cake! 🍰\nSaya tertarik memesan kue berikut:\n- *Menu*: ${product.name}\n- *Kategori*: ${product.category}\n- *Harga*: ${product.price}\n\nApakah stok masih tersedia untuk pengiriman hari ini? Terima kasih!`;
    const url = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // Handler Newsletter Subscribe
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setNewsletterSuccess(false);
    }, 4000);
  };

  return (
    <div className={styles.page}>
      {/* 1. NAVBAR ORGANISM */}
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={(catId) => {
          setActiveCategory(catId);
          setSearchQuery('');
          setTimeout(() => {
            const el = document.getElementById('catalog-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        }}
        onNavClick={(id) => {
          if (id === 'cakes' || id === 'shop') {
            const el = document.getElementById('catalog-section');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      {/* 2. HERO SECTION */}
      <section className={styles.hero} id="home">
        <Container>
          <div className={styles.hero__grid}>
            {/* Left Content */}
            <div className={styles.hero__content}>
              <div className={styles.hero__badge}>
                <span>♥</span> FRESH & DELICIOUS CAKES
              </div>

              <h1 className={styles.hero__title}>
                Made with love,<br />
                just for <span className={styles['hero__title-accent']}>you</span>
              </h1>

              <p className={styles.hero__description}>
                Koleksi kue artisan tart, bento cake, cinnamon roll, dan donat premium. Dibuat setiap hari dari bahan alami berkualitas tinggi untuk momen manismu.
              </p>

              <div className={styles.hero__actions}>
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => {
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  icon={<span>→</span>}
                  iconPosition="right"
                >
                  SHOP NOW
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    setActiveCategory('bento-cake');
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  CUSTOM CAKES
                </Button>

                <Button
                  variant="whatsapp"
                  size="lg"
                  href={`https://wa.me/${STORE_PHONE}?text=${encodeURIComponent('Halo AMORI Cake! 🍰 Saya ingin konsultasi pemesanan kue custom.')}`}
                  target="_blank"
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                    </svg>
                  }
                >
                  PESAN VIA WA
                </Button>
              </div>

              {/* Social Proof Row */}
              <div className={styles['hero__social-proof']}>
                <div className={styles.hero__avatars}>
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Customer" className={styles.hero__avatar} />
                  <img src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=80" alt="Customer" className={styles.hero__avatar} />
                  <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&auto=format&fit=crop&q=80" alt="Customer" className={styles.hero__avatar} />
                </div>
                <div className={styles['hero__proof-text']}>
                  <div>Loved by <strong>10,000+</strong> customers</div>
                  <div className={styles['hero__proof-rating']}>
                    ★★★★★ <span>4.9 (2,345 reviews)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Visual Image & Stamp */}
            <div className={styles.hero__visual}>
              <div className={styles['hero__image-wrapper']}>
                <img
                  src="images/SC1.jpeg"
                  alt="Celebration Strawberry Tart"
                  className={styles.hero__image}
                />
              </div>

              {/* Floating Same Day Delivery Stamp */}
              <div className={styles.hero__stamp}>
                <span className={styles['hero__stamp-icon']}>🚚</span>
                <span className={styles['hero__stamp-text']}>
                  SAME DAY<br />DELIVERY
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. VALUE PROPOSITION STRIP */}
      <section className={styles.features}>
        <Container>
          <div className={styles.features__grid}>
            <div className={styles.features__item}>
              <div className={styles.features__icon}>🚚</div>
              <div>
                <h4 className={styles.features__title}>Same Day Delivery</h4>
                <p className={styles.features__desc}>Pesan sebelum jam 14:00 WIB</p>
              </div>
            </div>

            <div className={styles.features__item}>
              <div className={styles.features__icon}>🍓</div>
              <div>
                <h4 className={styles.features__title}>Fresh Ingredients</h4>
                <p className={styles.features__desc}>100% Mentega & buah segar</p>
              </div>
            </div>

            <div className={styles.features__item}>
              <div className={styles.features__icon}>💬</div>
              <div>
                <h4 className={styles.features__title}>Order via WhatsApp</h4>
                <p className={styles.features__desc}>Respon cepat & ramah 24/7</p>
              </div>
            </div>

            <div className={styles.features__item}>
              <div className={styles.features__icon}>🎀</div>
              <div>
                <h4 className={styles.features__title}>Beautiful Packaging</h4>
                <p className={styles.features__desc}>Kotak estetik gratis kartu ucapan</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. CATALOG SECTION (Kategori Menu & Filter Interaktif) */}
      <section className={styles['catalog-control']} id="catalog-section">
        <Container>
          <div className={styles['catalog-control__header']}>
            <div className={styles['catalog-control__subtitle']}>KATALOG KUE AMORI</div>
            <h2 className={styles['catalog-control__title']}>
              Pilih Kue Favorit Anda
            </h2>
            <p style={{ color: '#635057', fontSize: '0.95rem' }}>
              Tersedia Tart Cake, Cinnamon Roll, Brownies Tart, Donat, dan Bento Cake.
            </p>
          </div>

          <div className={styles['catalog-control__bar']}>
            {/* Search Input Menggunakan Reusable Input Component */}
            <div className={styles['catalog-control__search']}>
              <Input
                id="cake-search-bar"
                placeholder="Cari kue idaman (misal: bento, cinnamon, brownies)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                rounded
                size="md"
                iconLeft={<span>🔍</span>}
                iconRight={
                  searchQuery ? (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8E7B82' }}
                    >
                      ✕
                    </button>
                  ) : null
                }
              />
            </div>

            {/* Kategori Filter Pills */}
            <div className={styles['catalog-control__categories']}>
              {cakeCategories.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`${styles['category-pill']} ${isActive ? styles['category-pill--active'] : ''}`}
                    onClick={() => setActiveCategory(cat.id)}
                  >
                    <span>{cat.icon}</span>
                    <span>{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 6. BEST SELLERS PRODUCT GRID */}
      <section className={styles.section}>
        <Container>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>
              {activeCategory !== 'all' ? (
                <span>
                  {currentCategory?.icon} {currentCategory?.name}{' '}
                  <span style={{ fontSize: '1rem', color: '#8E7B82', fontWeight: 500 }}>
                    ({filteredProducts.length} menu)
                  </span>
                </span>
              ) : searchQuery ? (
                `Hasil Pencarian "${searchQuery}" (${filteredProducts.length})`
              ) : (
                'BEST SELLERS'
              )}
            </h2>
            {activeCategory !== 'all' ? (
              <button
                type="button"
                className={styles.section__link}
                onClick={() => setActiveCategory('all')}
                style={{ background: 'none', border: 'none', cursor: 'pointer' }}
              >
                Lihat Semua Menu <span>→</span>
              </button>
            ) : (
              <a href="#catalog-section" className={styles.section__link}>
                VIEW ALL <span>→</span>
              </a>
            )}
          </div>

          <div className={styles['product-grid']}>
            {filteredProducts.length > 0 ? (
              bestSellers.map((item) => (
                <Card
                  key={item.id}
                  product={item}
                  variant={item.isBestSeller ? 'featured' : 'default'}
                  isWishlisted={wishlist.has(item.id)}
                  onWishlist={() => toggleWishlist(item)}
                  onDetail={handleOpenDetail}
                  onOrderWhatsApp={() => handleWhatsAppOrder(item)}
                />
              ))
            ) : (
              <div className={styles['empty-state']}>
                <div className={styles['empty-state__icon']}>🍰</div>
                <h3 className={styles['empty-state__text']}>
                  Kue yang Anda cari belum ditemukan
                </h3>
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                  }}
                >
                  Reset Filter & Pencarian
                </Button>
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* 7. TRENDING NOW SECTION (Khusus Bento Cake & Signature) */}
      {activeCategory === 'all' && !searchQuery && (
        <section className={styles.section} style={{ paddingTop: '0' }}>
          <Container>
            <div className={styles.section__header}>
              <h2 className={styles.section__title}>
                TRENDING NOW <span>🔥</span>
              </h2>
              <a
                href="#catalog-section"
                className={styles.section__link}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory('bento-cake');
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                LIHAT BENTO CAKES <span>→</span>
              </a>
            </div>

            <div className={`${styles['product-grid']} ${styles['product-grid--trending']}`}>
              {trendingProducts.map((item) => (
                <Card
                  key={item.id}
                  product={item}
                  variant="compact"
                  isWishlisted={wishlist.has(item.id)}
                  onWishlist={() => toggleWishlist(item)}
                  onDetail={handleOpenDetail}
                  onOrderWhatsApp={() => handleWhatsAppOrder(item)}
                />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 8. OCCASIONS FILTER STRIP (Sesuai Referensi CakeLuv) */}
      <section className={styles.occasions} id="occasions">
        <Container>
          <h3 className={styles.occasions__title}>Shop by Occasions</h3>
          <div className={styles.occasions__grid}>
            {[
              { icon: '🎂', label: 'Birthday' },
              { icon: '💖', label: 'Anniversary' },
              { icon: '💍', label: 'Wedding' },
              { icon: '👶', label: 'Kids Party' },
              { icon: '🏢', label: 'Corporate' },
              { icon: '🎁', label: 'All Occasions' },
            ].map((occ, idx) => (
              <div
                key={idx}
                className={styles.occasions__item}
                onClick={() => {
                  setActiveCategory('tart-cake');
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <div className={styles.occasions__circle}>{occ.icon}</div>
                <span className={styles.occasions__label}>{occ.label}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. NEWSLETTER / PROMO SUBSCRIBE */}
      <section className={styles.newsletter}>
        <Container>
          <div className={styles.newsletter__box}>
            <div className={styles.newsletter__media}>
              <img
                src="https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?w=300&auto=format&fit=crop&q=80"
                alt="Sweet Cupcake"
                className={styles.newsletter__img}
              />
            </div>

            <div className={styles.newsletter__content}>
              <span className={styles.newsletter__tag}>STAY SWEET! 🍓</span>
              <h3 className={styles.newsletter__title}>
                Subscribe & Get 10% Off
              </h3>
              <p className={styles.newsletter__desc}>
                Dapatkan penawaran eksklusif, alert produk baru, dan kejutan manis langsung ke inbox atau nomor WhatsApp Anda.
              </p>

              {newsletterSuccess ? (
                <div style={{ color: '#059669', fontWeight: 'bold', fontSize: '0.9rem' }}>
                  🎉 Terima kasih! Kode voucher 10% diskon telah kami kirimkan.
                </div>
              ) : (
                <form className={styles.newsletter__form} onSubmit={handleSubscribe}>
                  <Input
                    placeholder="Masukkan alamat email Anda"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    type="email"
                    required
                    size="md"
                    rounded
                  />
                  <Button type="submit" variant="primary" size="md">
                    SUBSCRIBE
                  </Button>
                </form>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* 10. FOOTER */}
      <footer className={styles.footer} id="about">
        <Container>
          <div className={styles.footer__grid}>
            <div>
              <div className={styles['footer__brand-title']}>
                Amori<span>Cake</span>
              </div>
              <p className={styles['footer__brand-desc']}>
                Toko kue artisan & pastri modern UMKM. Menyajikan Tart Cake, Cinnamon Roll, Brownies Tart, Donat, dan Bento Cake terbaik dengan cinta dan bahan berkualitas.
              </p>
            </div>

            <div className={styles.footer__col}>
              <h5>Menu Favorit</h5>
              <ul className={styles.footer__list}>
                <li><a href="#catalog-section" onClick={() => setActiveCategory('tart-cake')}>Tart Cake Spesial</a></li>
                <li><a href="#catalog-section" onClick={() => setActiveCategory('bento-cake')}>Bento Cake Korea</a></li>
                <li><a href="#catalog-section" onClick={() => setActiveCategory('cinnamon-roll')}>Cinnamon Roll Glaze</a></li>
                <li><a href="#catalog-section" onClick={() => setActiveCategory('brownies-tart')}>Brownies Tart Fudgy</a></li>
                <li><a href="#catalog-section" onClick={() => setActiveCategory('donat')}>Artisan Glazed Donut</a></li>
              </ul>
            </div>

            <div className={styles.footer__col}>
              <h5>Layanan & Order</h5>
              <ul className={styles.footer__list}>
                <li><a href={`https://wa.me/${STORE_PHONE}`} target="_blank">Pesan Cepat via WhatsApp</a></li>
                <li><a href="#catalog-section">Custom Cake & Lilin</a></li>
                <li><a href="#home">Same Day Delivery</a></li>
                <li><a href="#occasions">Katalog Acara</a></li>
              </ul>
            </div>

            <div className={styles.footer__col}>
              <h5>Hubungi Kami</h5>
              <ul className={styles.footer__list}>
                <li>
                  <a
                    href="https://maps.app.goo.gl/ys3VFUZ95wUmhBjw8"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📍 Jl. Kerinci No. 06, Banyuwangi
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${STORE_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📱 WhatsApp: Chat Admin
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/amoricake.bwi?psln=MXdjYTJyNGhvdmZ3cw=="
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    📷 Instagram: @amoricake.bwi
                  </a>
                </li>
                <li>
                  <a
                    href="https://linktr.ee/amoricake.bwi"
                  >
                    💌Linktree
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.footer__bottom}>
            <div>
              © 2026 AMORI Cake. All Rights Reserved.
            </div>
            <div className={styles['footer__badge-uts']}>
              Tugas UTS Desain Sistem: Next.js + BEM CSS + Responsive Tested @dijahaechan
            </div>
          </div>
        </Container>
      </footer>

      {/* 11. PRODUCT DETAIL MODAL (Pop-up Sesuai Request) */}
      <Modal
        isOpen={isModalOpen}
        product={selectedProduct}
        onClose={handleCloseDetail}
      />
    </div>
  );
}
