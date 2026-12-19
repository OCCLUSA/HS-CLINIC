import { ClinicianBackground } from './ClinicianBackground';
import { Camera, MessageCircle, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import welcomeDesktop from '@/assets/home/operator-trust-welcome-desktop-v1.webp';
import welcomeMobile from '@/assets/home/operator-trust-welcome-mobile-v1.webp';
import photographyDesktop from '@/assets/home/operator-trust-photography-desktop-v1.webp';
import photographyMobile from '@/assets/home/operator-trust-photography-mobile-v1.webp';

export function HomeOperatorTrust() {
  return (
    <section className="relative overflow-hidden border-b border-white/5 px-4 py-24 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_44%,rgba(212,175,55,0.12),transparent_46%)]" />
      <div className="relative mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 shadow-2xl shadow-black/40 lg:grid-cols-[0.84fr_1.16fr]">
        <div className="order-2 flex flex-col justify-center px-7 py-12 sm:px-10 lg:order-1 lg:px-14 lg:py-16">
          <p className="text-gold-300 text-sm font-semibold tracking-[0.24em] uppercase">
            A clinician led conversation
          </p>
          <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
            Why Dr. Haitham Sharshar?
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Your first conversation is a place to explain what concerns you, ask questions, and
            understand which records may be useful before arranging an examination in Cairo.
          </p>
          <ClinicianBackground />
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-gray-400">
            <ShieldCheck aria-hidden="true" className="text-gold-400 mt-0.5 h-5 w-5 shrink-0" />
            <p>
              Online records can organise the discussion. Recommendations require appropriate
              examination, diagnostics, and clinician review.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/about"
              className="border-gold-400/30 text-gold-300 inline-flex min-h-12 items-center rounded-xl border px-6 py-3 font-semibold transition-colors hover:bg-white/10 hover:text-white motion-reduce:transition-none"
            >
              Meet the clinic
            </Link>
            <Link
              to="/send-your-records?source=home_operator_trust"
              className="bg-gold-400 text-dark-950 inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-3 font-bold transition-colors hover:bg-white motion-reduce:transition-none"
            >
              <MessageCircle aria-hidden="true" className="h-5 w-5" />
              Start with your records
            </Link>
          </div>
        </div>

        <picture className="order-1 block min-h-[28rem] lg:order-2 lg:min-h-[36rem]">
          <source media="(max-width: 767px)" srcSet={welcomeMobile} />
          <img
            src={welcomeDesktop}
            alt="Dr Haitham Sharshar welcoming patients at HS Clinic in Cairo"
            width="1665"
            height="945"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </div>
    </section>
  );
}

export function ClinicalPhotographyPanel() {
  return (
    <figure className="overflow-hidden rounded-3xl border border-white/10 bg-black/30">
      <picture className="block aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
        <source media="(max-width: 767px)" srcSet={photographyMobile} />
        <img
          src={photographyDesktop}
          alt="Dr Haitham Sharshar documenting a dental examination with clinical photography"
          width="1665"
          height="937"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </picture>
      <figcaption className="flex gap-3 border-t border-white/10 px-5 py-4 text-sm leading-6 text-gray-400">
        <Camera aria-hidden="true" className="text-gold-400 mt-0.5 h-5 w-5 shrink-0" />
        Clinical photography may support documentation and discussion when it is appropriate for the
        individual examination.
      </figcaption>
    </figure>
  );
}
