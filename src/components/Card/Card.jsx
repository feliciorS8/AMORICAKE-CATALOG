import React from 'react';
import styles from './Card.module.css';
import Badge from '../Badge/Badge';
import Button from '../Button/Button';
import { STORE_PHONE } from '../../data/products';

/**
 * AMORI ProductCard Component
 * BEM Hierarchy:
 * - Block: .amori-card
 * - Elements:
 *    .amori-card__media, .amori-card__image, .amori-card__badge-slot,
 *    .amori-card__wishlist, .amori-card__body, .amori-card__category,
 *    .amori-card__title, .amori-card__desc, .amori-card__rating,
 *    .amori-card__stars, .amori-card__reviews, .amori-card__footer,
 *    .amori-card__price-box, .amori-card__price, .amori-card__price-strike,
 *    .amori-card__actions
 * - Modifiers:
 *    .amori-card--featured, .amori-card--compact, .amori-card--horizontal
 */
export default function Card({
  product,
  variant = 'default', // 'default' | 'featured' | 'compact' | 'horizontal'
  onDetail,
  onOrderWhatsApp,
  onAddToCart,
  onWishlist,
  isWishlisted = false,
  className = '',
  ...props
}) {
  if (!product) return null;

  const blockClass = styles['amori-card'];
  const variantClass = variant !== 'default' ? styles[`amori-card--${variant}`] : '';

  const cardClasses = [
    blockClass,
    variantClass,
    className,
  ].filter(Boolean).join(' ');

  // Format pesan dan link WhatsApp otomatis
  const waMessage = `Halo AMORI Cake! 🍰\nSaya tertarik memesan menu:\n- *Kue*: ${product.name}\n- *Kategori*: ${product.category}\n- *Harga*: ${product.price}\n\nApakah stok masih tersedia untuk pengiriman hari ini? Terima kasih!`;
  const waUrl = `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(waMessage)}`;

  return (
    <article className={cardClasses} {...props}>
      {/* Media / Image Box */}
      <div
        className={styles['amori-card__media']}
        onClick={() => onDetail && onDetail(product)}
        style={{ cursor: 'pointer' }}
        title="Klik untuk lihat detail kue"
      >
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className={styles['amori-card__image']}
            loading="lazy"
          />
        ) : (
          <div className={styles['amori-card__placeholder']}>
            <span>🎂 {product.category}</span>
          </div>
        )}

        {/* Floating Badge Slot */}
        {product.badge && (
          <div className={styles['amori-card__badge-slot']}>
            <Badge
              variant={product.badgeVariant || 'bestseller'}
              size="sm"
            >
              {product.badge}
            </Badge>
          </div>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          className={`${styles['amori-card__wishlist']} ${isWishlisted ? styles['amori-card__wishlist--active'] : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            if (onWishlist) onWishlist(product);
          }}
          aria-label="Simpan ke wishlist"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill={isWishlisted ? '#E85072' : 'none'} stroke="#E85072" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      {/* Content Body */}
      <div className={styles['amori-card__body']}>
        {product.category && (
          <span className={styles['amori-card__category']}>
            {product.category}
          </span>
        )}

        <h3
          className={styles['amori-card__title']}
          onClick={() => onDetail && onDetail(product)}
          style={{ cursor: 'pointer' }}
          title="Klik untuk lihat detail kue"
        >
          {product.name}
        </h3>

        {product.description && (
          <p className={styles['amori-card__desc']}>{product.description}</p>
        )}

        {/* Rating Row */}
        <div className={styles['amori-card__rating']}>
          <span className={styles['amori-card__stars']}>
            {'★'.repeat(Math.round(product.rating || 5))}
          </span>
          <span className={styles['amori-card__reviews']}>
            ({product.reviews || '240'} ulasan)
          </span>
        </div>

        {/* Footer / Price & Action */}
        <div className={styles['amori-card__footer']}>
          <div className={styles['amori-card__price-box']}>
            {product.originalPrice && (
              <span className={styles['amori-card__price-strike']}>
                {product.originalPrice}
              </span>
            )}
            <span className={styles['amori-card__price']}>
              {product.price}
            </span>
          </div>

          <div className={styles['amori-card__actions']}>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onDetail && onDetail(product)}
            >
              Detail
            </Button>

            <Button
              variant="whatsapp"
              size="sm"
              href={waUrl}
              target="_blank"
              icon={
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
                </svg>
              }
              onClick={() => onOrderWhatsApp && onOrderWhatsApp(product)}
            >
              Pesan WA
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}

