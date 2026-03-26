'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import styles from './Footer.module.scss';
import { IconPhone, IconMail, IconPin, IconLogIn } from '@/components/ui/icons';

function getInitials(email: string): string {
  const name = email.split('@')[0];
  return name.slice(0, 2).toUpperCase();
}

export const Footer = () => {
  const { user, isAuthenticated } = useAuthStore();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.topInner}>
          <div className={styles.brand}>
            <span className={styles.brandName}>
              Abelohost Shop<span style={{ color: 'var(--c-accent)' }}>.</span>
            </span>
          </div>

          <a href="tel:+71234567890" className={styles.contactItem}>
            <div className={styles.contactIcon}>
              <IconPhone />
            </div>
            <div className={styles.contactLabel}>
              <span className={styles.contactType}>Phone</span>
              <span className={styles.contactValue}>+7 (123) 456-78-90</span>
            </div>
          </a>

          <a href="mailto:hello@dummyjson.store" className={styles.contactItem}>
            <div className={styles.contactIcon}>
              <IconMail />
            </div>
            <div className={styles.contactLabel}>
              <span className={styles.contactType}>Email</span>
              <span className={styles.contactValue}>hello@dummyjson.store</span>
            </div>
          </a>

          <div className={styles.contactItem} style={{ pointerEvents: 'none' }}>
            <div className={styles.contactIcon}>
              <IconPin />
            </div>
            <div className={styles.contactLabel}>
              <span className={styles.contactType}>Location</span>
              <span className={styles.contactValue}>USA, California</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copyright}>{currentYear} Abelohost Shop. All rights reserved.</p>

          {isAuthenticated && user ? (
            <div className={styles.status}>
              <div className={styles.avatar}>{getInitials(user.email)}</div>
              <span>
                Signed in as <span className={styles.statusEmail}>{user.email}</span>
              </span>
            </div>
          ) : (
            <Link href="/login" className={styles.loginLink}>
              <IconLogIn />
              Sign in
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
};
