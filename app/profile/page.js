import ProfileClient from './ProfileClient';

export const metadata = {
  title: 'Company Profile | Magnetic Component Manufacturer in Coimbatore',
  description:
    'Learn about Magnova Electronics — our Coimbatore manufacturing facility, R&D and magnetics design capabilities, quality testing, ISO 9001:2015 progress, and UL, CE, RoHS & REACH compliance.',
  keywords: [
    'Magnova Electronics Profile',
    'Magnetic Component Manufacturer Coimbatore',
    'Toroidal Transformer Manufacturer India',
    'UL CE RoHS REACH Transformers',
    'Magnova Manufacturing Facility',
  ],
  alternates: {
    canonical: '/profile',
  },
  openGraph: {
    title: 'Company Profile | Magnova Electronics',
    description:
      'Design, manufacture, and supply of high-performance toroidal transformers, inductors, and custom magnetic solutions built to UL, CE, RoHS & REACH standards.',
    url: '/profile',
    type: 'website',
    images: [
      {
        url: '/images/facility.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Manufacturing Facility',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Company Profile | Magnova Electronics',
    description:
      'Explore Magnova Electronics’ manufacturing capabilities, quality assurance, and international compliance standards.',
    images: ['/images/facility.jpg'],
  },
};

export default function ProfilePage() {
  return <ProfileClient />;
}