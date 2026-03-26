'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { isAxiosError } from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { authService } from '@/services/auth';
import styles from './login.module.scss';
import {
  IconMail,
  IconLock,
  IconAlert,
  IconArrow,
  IconShield,
  IconBox,
  IconGift,
  IconTruck,
  IconGoogle,
  IconGitHub,
} from '@/components/ui/icons';

type FormData = {
  email: string;
  password: string;
};

type Errors = {
  email: string;
  password: string;
  api: string;
};

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((s) => s.login);

  const [formData, setFormData] = useState<FormData>({ email: '', password: '' });
  const [errors, setErrors] = useState<Errors>({ email: '', password: '', api: '' });
  const [remember, setRemember] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const validate = useCallback((): boolean => {
    const next: Errors = { email: '', password: '', api: '' };

    if (!formData.email.trim()) next.email = 'Enter your email or username';
    if (!formData.password) next.password = 'Enter your password';

    setErrors(next);
    return !next.email && !next.password;
  }, [formData]);

  const handleChange = (key: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setFormData((p) => ({ ...p, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    try {
      const userData = await authService.login({
        username: formData.email,
        password: formData.password,
      });

      login(userData);
      router.push('/');
    } catch (err: unknown) {
      let msg = 'Invalid credentials';

      if (isAxiosError(err)) {
        const data = err.response?.data;
        if (typeof data === 'string') msg = data;
        else if (data?.message) msg = data.message;
      }

      setErrors({ email: '', password: '', api: msg });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className={styles.wrapper}>
      <div className={styles.layout}>
        <div className={styles.panel}>
          <div className={styles.panelLogo}>
            <span className={styles.panelName}>
              Abelomock Shop<span style={{ color: 'var(--c-accent)' }}>.</span>
            </span>
          </div>

          <div className={styles.panelBody}>
            <span className={styles.panelTag}>Members only</span>
            <h2 className={styles.panelH}>Exclusive deals for every order</h2>
            <p className={styles.panelSub}>
              Sign in to unlock personalised offers, order tracking and faster checkout.
            </p>
          </div>

          <div className={styles.perks}>
            {[
              { icon: <IconTruck />, text: 'Free shipping on orders over $50' },
              { icon: <IconGift />, text: 'Member discounts up to 30%' },
              { icon: <IconBox />, text: 'Track orders in real time' },
            ].map(({ icon, text }) => (
              <div key={text} className={styles.perk}>
                <div className={styles.perkDot}>{icon}</div>
                <span className={styles.perkText}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.side}>
          <div className={styles.sideHead}>
            <h1 className={styles.sideH}>Sign in to your account</h1>
            <p className={styles.sideSub}>
              New here? <Link href="/sign-up">Create a free account</Link>
            </p>
          </div>

          <div className={styles.socialRow}>
            <button type="button" className={styles.socBtn}>
              <IconGoogle /> Google
            </button>
            <button type="button" className={styles.socBtn}>
              <IconGitHub /> GitHub
            </button>
          </div>

          <div className={styles.divider}>
            <div className={styles.dividerLine} />
            <span className={styles.dividerText}>or with email</span>
            <div className={styles.dividerLine} />
          </div>

          <form onSubmit={handleSubmit} noValidate>
            {errors.api && (
              <div role="alert" className={styles.apiError}>
                <IconAlert /> {errors.api}
              </div>
            )}

            <div className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.labelText}>Email or username</span>
              </div>

              <div className={styles.inputWrap}>
                <IconMail />
                <input
                  type="text"
                  autoComplete="username"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange('email')}
                  className={errors.email ? styles.hasError : ''}
                />
              </div>

              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.labelText}>Password</span>
                <Link href="/forgot-password" className={styles.labelLink}>
                  Forgot?
                </Link>
              </div>

              <div className={styles.inputWrap}>
                <IconLock />
                <input
                  type="password"
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange('password')}
                  className={errors.password ? styles.hasError : ''}
                />
              </div>

              {errors.password && <span className={styles.errorText}>{errors.password}</span>}
            </div>

            <div className={styles.checkboxRow}>
              <input
                type="checkbox"
                id="remember"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember">Keep me signed in</label>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
              {isLoading ? <span className={styles.spinner} /> : <IconArrow />}
              {isLoading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className={styles.trust}>
            {[
              { icon: <IconShield />, label: 'SSL secured' },
              { icon: <IconLock />, label: 'Data protected' },
            ].map(({ icon, label }) => (
              <span key={label} className={styles.trustItem}>
                {icon}
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
