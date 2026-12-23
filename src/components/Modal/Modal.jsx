'use client';

import React, { useEffect } from 'react';
import styles from './Modal.module.css';
import Badge from '../Badge/Badge';
import Button from '../Button/Button';
import { STORE_PHONE } from '../../data/products';

/**
 * AMORI Product Detail Modal Component
 * Mengacu persis pada referensi popup detail produk:
 * - Block: .amori-modal
 * - Elements: .amori-modal__backdrop, .amori-modal__card, .amori-modal__close,
 *             .amori-modal__media, .amori-modal__image, .amori-modal__body,
 *             .amori-modal__badge, .amori-modal__title, .amori-modal__category,
 *             .amori-modal__desc, .amori-modal__rating, .amori-modal__price-box,
 *             .amori-modal__price, .amori-modal__price-strike, .amori-modal__actions
 * - Modifiers: .amori-modal--open
 */
export default function Modal({ isOpen, product, onClose }) {
  // Tutup dengan tombol Escape
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const waMessage = `Halo AMORI Cake! 🍰\nSaya ingin memesan menu:\n- *Kue*: ${product.name}\n- *Kategori*: ${product.category}\n- *Harga*: ${product.price}\n\nApakah stok masih tersedia untuk pengiriman hari ini? Terima kasih!`;
  const waUrl = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(waMessage)}`;

  return (
    <div
      className={`${styles['amori-modal']} ${styles['amori-modal--open']}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      {/* Backdrop Gelap Blur */}
      <div
        className={styles['amori-modal__backdrop']}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Card Popup Tengah */}
      <div className={styles['amori-modal__card']}>
        {/* Tombol Close Silang di Pojok Atas */}
        <button
          type="button"
          className={styles['amori-modal__close']}
          onClick={onClose}
          aria-label="Tutup Detail Produk"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {/* Gambar Produk Penuh */}
        <div className={styles['amori-modal__media']}>
          <img
            src={product.image}
            alt={product.name}
            className={styles['amori-modal__image']}
          />
        </div>

        {/* Konten Detail Produk */}
        <div className={styles['amori-modal__body']}>
          {/* Badge Tag Kategori / Promo */}
          <div className={styles['amori-modal__badge']}>
            <Badge
              variant={product.badgeVariant || 'bestseller'}
              size="sm"
            >
              {product.badge || product.category}
            </Badge>
          </div>

          {/* Nama Produk */}
          <h2 id="modal-product-title" className={styles['amori-modal__title']}>
            {product.name}
          </h2>

          {/* Label Kategori */}
          <p className={styles['amori-modal__category']}>
            Kategori: <strong>{product.category}</strong>
          </p>

          {/* Deskripsi Lengkap Produk */}
          <p className={styles['amori-modal__desc']}>
            {product.description ||
              'Dibuat dengan bahan premium berkualitas tinggi, tanpa bahan pengawet. Tekstur lembut dan rasa otentik khas AMORI Cake siap menemani perayaan manismu.'}
          </p>

          {/* Rating & Reviews */}
          <div className={styles['amori-modal__rating']}>
            <span className={styles['amori-modal__stars']}>
              {'★'.repeat(Math.round(product.rating || 5))}
            </span>
            <span className={styles['amori-modal__rating-text']}>
              {product.rating || '5.0'} ({product.reviews || '240'} ulasan pelanggan)
            </span>
          </div>

          {/* Harga Produk */}
          <div className={styles['amori-modal__price-box']}>
            {product.originalPrice && (
              <span className={styles['amori-modal__price-strike']}>
                {product.originalPrice}
              </span>
            )}
            <span className={styles['amori-modal__price']}>
              {product.price}
            </span>
          </div>

          {/* Tombol Aksi Utama: Beli Sekarang via WA */}
          <div className={styles['amori-modal__actions']}>
            <Button
              variant="whatsapp"
              size="lg"
              fullWidth
              href={waUrl}
              target="_blank"
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
              }
              onClick={onClose}
            >
              Beli Sekarang via WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

