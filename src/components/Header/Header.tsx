'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { IconLogOut, IconLogIn } from '@/components/ui/icons';
import styles from './Header.module.scss';

function getInitials(firstName: string, lastName: string): string {
  return `${firstName[0] ?? ''}${lastName[0] ?? ''}`.toUpperCase();
}

export const Header = () => {
  const router = useRouter();

  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);
  const isClient = typeof window !== 'undefined';

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoName}>
            Abelomock Shop<span style={{ color: 'var(--c-accent)' }}>.</span>
          </span>
        </Link>

        <nav className={styles.nav}>
          {isClient && isAuthenticated && user ? (
            <div className={styles.userMenu}>
              <div className={styles.userInfo}>
                <div className={styles.avatar}>{getInitials(user.firstName, user.lastName)}</div>
                <span className={styles.userName}>
                  {user.firstName} {user.lastName}
                </span>
              </div>

              <div className={styles.divider} aria-hidden="true" />

              <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
                <IconLogOut />
                Sign out
              </button>
            </div>
          ) : (
            <Link href="/login" className={styles.loginLink}>
              <IconLogIn />
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
};
