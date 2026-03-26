'use client';

import { useEffect, useState, useMemo } from 'react';
import { productService } from '@/services/products';
import { ProductCard } from '@/components/ProductCard/ProductCard';
import { Product } from '@/types';
import styles from './page.module.scss';

const ITEMS_LIMIT = 12;

function SkeletonCard() {
  return (
    <div className={styles.skeleton}>
      <div className={styles.skeletonImage} />
      <div className={styles.skeletonBody}>
        <div className={`${styles.skeletonLine} ${styles.category}`}>&nbsp;</div>
        <div className={`${styles.skeletonLine} ${styles.title}`}>&nbsp;</div>
        <div className={`${styles.skeletonLine} ${styles.price}`}>&nbsp;</div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getProducts(ITEMS_LIMIT);
        setProducts(data);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Category math
  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['all', ...unique];
  }, [products]);

  // Filters
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <main className={styles.container}>
      <header className={styles.pageHeader}>
        <h1 className={styles.heading}>Latest Arrivals</h1>
        {!isLoading && <div className={styles.count}>{filteredProducts.length} items</div>}
      </header>

      {!isLoading && (
        <div className={styles.filterToolbar}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.filterBtn} ${activeCategory === cat ? styles.active : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}

      <div className={styles.grid}>
        {isLoading
          ? Array.from({ length: ITEMS_LIMIT }).map((_, i) => <SkeletonCard key={i} />)
          : filteredProducts.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
    </main>
  );
}
