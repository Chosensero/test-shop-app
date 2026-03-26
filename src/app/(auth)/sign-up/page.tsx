'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { isAxiosError } from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import styles from './sign-up.module.scss';
import {
  IconMail,
  IconLock,
  IconUser,
  IconAlert,
  IconArrow,
  IconShield,
  IconBox,
  IconGift,
  IconTruck,
  IconGoogle,
  IconGitHub,
} from '@/components/ui/icons';

export default function SignUpPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    api: '',
  });
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const e = {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      api: '',
    };
    let ok = true;

    if (!formData.firstName.trim()) {
      e.firstName = 'First name is required';
      ok = false;
    }

    if (!formData.lastName.trim()) {
      e.lastName = 'Last name is required';
      ok = false;
    }

    if (!formData.email.trim()) {
      e.email = 'Email is required';
      ok = false;
    } else if (!formData.email.includes('@')) {
      e.email = 'Please enter a valid email';
      ok = false;
    }

    if (formData.password.length < 6) {
      e.password = 'Minimum 6 characters';
      ok = false;
    }

    if (formData.confirmPassword !== formData.password) {
      e.confirmPassword = 'Passwords do not match';
      ok = false;
    }

    if (!agreeTerms) {
      e.api = 'You must agree to the terms and conditions';
      ok = false;
    }

    setErrors(e);
    return ok;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    setErrors((p) => ({ ...p, api: '' }));

    try {
      const userData = {
        id: Date.now(),
        username: formData.email.split('@')[0],
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        gender: 'male',
        image: `https://picsum.photos/seed/${formData.email}/100/100.jpg`,
      };

      login(userData);
      router.push('/');
    } catch (err) {
      let msg = 'An unexpected error occurred';
      if (isAxiosError(err)) msg = err.response?.data?.message || 'Registration failed';
      setErrors((p) => ({ ...p, api: msg }));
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
              Abelohost Shop<span style={{ color: 'var(--c-accent)' }}>.</span>
            </span>
          </div>

          <div className={styles.panelBody}>
            <span className={styles.panelTag}>Join the community</span>
            <h2 className={styles.panelH}>Start your shopping journey today</h2>
            <p className={styles.panelSub}>
              Create an account to access exclusive deals, track orders, and enjoy a personalized
              shopping experience.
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
            <h1 className={styles.sideH}>Create your account</h1>
            <p className={styles.sideSub}>
              Already have an account? <Link href="/login">Sign in</Link>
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

            <div className={styles.nameRow}>
              <div className={styles.field}>
                <div className={styles.fieldLabel}>
                  <span className={styles.labelText}>First Name</span>
                </div>
                <div className={styles.inputWrap}>
                  <IconUser />
                  <input
                    type="text"
                    autoComplete="given-name"
                    placeholder="John"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className={errors.firstName ? styles.hasError : ''}
                  />
                </div>
                {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
              </div>

              <div className={styles.field}>
                <div className={styles.fieldLabel}>
                  <span className={styles.labelText}>Last Name</span>
                </div>
                <div className={styles.inputWrap}>
                  <IconUser />
                  <input
                    type="text"
                    autoComplete="family-name"
                    placeholder="Doe"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className={errors.lastName ? styles.hasError : ''}
                  />
                </div>
                {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.labelText}>Email</span>
              </div>
              <div className={styles.inputWrap}>
                <IconMail />
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={errors.email ? styles.hasError : ''}
                />
              </div>
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.labelText}>Password</span>
              </div>
              <div className={styles.inputWrap}>
                <IconLock />
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className={errors.password ? styles.hasError : ''}
                />
              </div>
              {errors.password && <span className={styles.errorText}>{errors.password}</span>}
            </div>

            <div className={styles.field}>
              <div className={styles.fieldLabel}>
                <span className={styles.labelText}>Confirm Password</span>
              </div>
              <div className={styles.inputWrap}>
                <IconLock />
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className={errors.confirmPassword ? styles.hasError : ''}
                />
              </div>
              {errors.confirmPassword && (
                <span className={styles.errorText}>{errors.confirmPassword}</span>
              )}
            </div>

            <div className={styles.checkboxRow}>
              <input
                type="checkbox"
                id="terms"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
              />
              <label htmlFor="terms">
                I agree to the <Link href="/terms">Terms of Service</Link> and{' '}
                <Link href="/privacy">Privacy Policy</Link>
              </label>
            </div>

            <button type="submit" className={styles.submitBtn} disabled={isLoading}>
              {isLoading ? <span className={styles.spinner} aria-hidden /> : <IconArrow />}
              {isLoading ? 'Creating account…' : 'Create account'}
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
