import EngineeringServicesClient from './EngineeringServicesClient';

export const metadata = {
  title: 'Engineering Services | Magnetics Design, PPAP & Lean Line Setup',
  description:
    'Explore Magnova Electronics engineering services: custom magnetics design support, AIAG-aligned PPAP qualification, lean manufacturing line setup, and NVA shop-floor automation.',
  keywords: [
    'Magnova Engineering Services',
    'Custom Magnetics Design Support',
    'PPAP Support Engineering India',
    'Lean Manufacturing Line Setup',
    'NVA Identification and Automation',
    'Transformer Design Consultation Coimbatore',
  ],
  alternates: {
    canonical: '/engineering-services',
  },
  openGraph: {
    title: 'Engineering Services | Magnova Electronics',
    description:
      'End-to-end engineering support: custom magnetics design, PPAP documentation, lean line setup, and shop-floor automation.',
    url: '/engineering-services',
    type: 'website',
    images: [
      {
        url: '/images/banner-toroid.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Engineering Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Engineering Services | Magnova Electronics',
    description:
      'Custom magnetics design, PPAP support, lean line setup, and automation solutions.',
    images: ['/images/banner-toroid.jpg'],
  },
};

export default function EngineeringServicesPage() {
  return <EngineeringServicesClient />;
}