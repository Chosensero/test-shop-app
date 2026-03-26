import Image from 'next/image';
import styles from './ProductCard.module.scss';
import { Product } from '@/types';
import { IconArrow, IconStar } from '@/components/ui/icons';

interface Props {
  product: Product;
}

export const ProductCard = ({ product }: Props) => {
  const discount = product.discountPercentage ?? 0;
  const hasDiscount = discount > 0;

  return (
    <article className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          unoptimized
          loading="eager"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className={styles.image}
        />

        {hasDiscount && <span className={styles.badge}>-{Math.round(discount)}%</span>}

        <div className={styles.imageOverlay}>
          <span className={styles.viewBtn}>
            View <IconArrow />
          </span>
        </div>
      </div>

      <div className={styles.info}>
        {product.category && <span className={styles.category}>{product.category}</span>}
        <h3 className={styles.title}>{product.title}</h3>

        <div className={styles.priceRow}>
          <span className={styles.price}>${product.price}</span>

          {typeof product.rating === 'number' && (
            <span className={styles.rating}>
              <IconStar />
              {product.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
