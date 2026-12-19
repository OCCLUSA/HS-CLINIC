import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import clinic from '@/data/clinic.json';
import logo from '@/assets/logo.webp';
import { getClinicLanguagePair } from '@/lib/clinicLanguages';
import { PrivacyNotice } from './PrivacyNotice';

const navigation = [
  { to: '/ar/', label: 'الرئيسية' },
  { to: '/ar/about/', label: 'عن الدكتور' },
  { to: '/ar/services/', label: 'خدمات الأسنان' },
  { to: '/ar/contact/', label: 'اتصل بنا' },
];

export default function ArabicLayout() {
  const { pathname } = useLocation();
  const main = useRef<HTMLElement>(null);
  const previousPath = useRef(pathname);
  const pair = getClinicLanguagePair(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <div className="bg-dark-950 flex min-h-screen flex-col text-white [font-family:Tahoma,Arial,sans-serif]" lang="ar-EG" dir="rtl">
      <Helmet htmlAttributes={{ lang: 'ar-EG', dir: 'rtl' }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:mx-4 focus:my-2 focus:text-gold-300">انتقل للمحتوى</a>
      <header className="border-b border-white/10 bg-dark-900">
        <nav className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-3 px-5 sm:flex sm:gap-7 sm:px-8" aria-label="القائمة الرئيسية">
          <Link to="/ar/" aria-label={clinic.arabic.name} className="inline-flex h-20 w-fit items-center">
            <img src={logo} alt="" width="92" height="92" className="h-[92px] w-[92px] object-contain" />
          </Link>
          <Link to={pair?.en ?? '/'} hrefLang="en" lang="en" dir="ltr"
            className="inline-flex min-h-11 w-fit items-center rounded-lg border border-gold-400/35 px-3 text-sm font-bold text-gold-300 hover:bg-gold-400/10 sm:order-2 sm:ms-auto">
            English
          </Link>
          <ul className="col-span-2 flex flex-wrap gap-x-4 border-t border-white/10 sm:border-0">
            {navigation.map(({ to, label }) => (
              <li key={to}>
                <NavLink to={to} end={to === '/ar/'} className={({ isActive }) => `inline-flex min-h-11 items-center text-sm font-semibold ${isActive ? 'text-gold-300' : 'text-gray-200 hover:text-white'}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main ref={main} id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      <footer className="border-t border-white/10 bg-dark-900 px-5 py-7 text-sm text-gray-300">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-5">
          <Link to="/ar/contact/" className="text-gold-300 underline underline-offset-4">{clinic.arabic.name} · زهراء المعادي</Link>
          <a href={`tel:${clinic.bookingPhone}`} className="text-gold-300 underline underline-offset-4"><bdi dir="ltr">{clinic.bookingPhone}</bdi></a>
          <Link to="/privacy-policy/" hrefLang="en">الخصوصية (بالإنجليزية)</Link>
          <Link to="/medical-disclaimer/" hrefLang="en">عن المعلومات الطبية (بالإنجليزية)</Link>
        </div>
      </footer>
      <PrivacyNotice language="ar" />
    </div>
  );
}
