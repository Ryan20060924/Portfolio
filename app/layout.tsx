import type { Metadata } from 'next';
import './globals.scss';

export const metadata: Metadata = {
  title: 'Ryan Joshi — Full-Stack Developer & UI/UX Designer',
  description: 'Ryan Joshi builds thoughtful digital products at the intersection of full-stack development, design, and product thinking.',
  openGraph: { title: 'Ryan Joshi — The Human Signal', description: 'Developer, designer, and product-minded technology enthusiast.', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Ryan Joshi — The Human Signal', description: 'Developer, designer, and product-minded technology enthusiast.' },
};

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ryan Joshi',
  jobTitle: 'Full-Stack Developer and UI/UX Designer',
  description: 'A technology enthusiast interested in full-stack development, interface design, and product thinking.',
  sameAs: [
    'https://github.com/Ryan20060924',
    'https://www.linkedin.com/in/ryan-joshi-19b752321/',
    'https://www.instagram.com/ryanjoshi01/',
  ],
  knowsAbout: ['Full-stack development', 'UI/UX design', 'Product thinking', 'Generative AI', 'Cloud computing', 'Data analytics'],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} /></body></html>;
}
