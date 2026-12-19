import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SITE_NAME } from '@/lib/seo';

export function NotFound() {
  return (
    <div className="bg-dark-950 min-h-[75vh] px-6 pt-32 pb-16 text-white">
      <Helmet>
        <title>Page Not Found | {SITE_NAME}</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="mx-auto max-w-xl">
        <h1 className="font-serif text-4xl font-bold sm:text-5xl">Page not found</h1>
        <p className="mt-4 leading-7 text-gray-300">
          The page may have moved. You can find our treatment guides or contact the clinic below.
        </p>
        <nav aria-label="Find a page" className="text-gold-300 mt-6 flex flex-wrap gap-x-6 gap-y-2 underline underline-offset-4 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a:hover]:text-white">
          <Link to="/">HS Clinic home</Link>
          <Link to="/services/">Dental services</Link>
          <Link to="/contact/">Contact the clinic</Link>
        </nav>
      </div>
    </div>
  );
}
