import { useEffect } from 'react';
import Hero from '../components/Hero';
import { lazy, Suspense } from 'react';
const BelowFold = lazy(() => import('./BelowFold'));

/** Sets the document title / description and Person structured data from the API profile. */
function useSeo(profile) {
  useEffect(() => {
    const title = profile.seo?.title || `${profile.name} | ${profile.title}`;
    document.title = title;
    const desc = profile.seo?.description || profile.summary;
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', desc);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person',
      name: profile.name, jobTitle: profile.title, email: profile.email,
      address: { '@type': 'PostalAddress', addressLocality: profile.location },
      sameAs: (profile.socials || []).filter((s) => s.url).map((s) => s.url),
    });
    document.head.appendChild(ld);
    return () => ld.remove();
  }, [profile]);
}

export default function Home({ data }) {
  useSeo(data.profile);
  return (
    <>
      <Hero data={data} />
      {/* Everything below the hero loads as a second chunk so the first paint ships less JavaScript. */}
      <Suspense fallback={<div style={{ minHeight: '100vh' }} aria-hidden="true" />}>
        <BelowFold data={data} />
      </Suspense>
    </>
  );
}
