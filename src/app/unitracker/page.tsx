import type { Metadata } from 'next';
import UniTrackerClient from './UniTrackerClient';

export const metadata: Metadata = {
  title: 'UniTracker: AI University & B-School Application Tracker | MBA Wizards',
  description:
    'Plan global UG, MBA & PG admissions with UniTracker: AI-verified university deadlines, net-price calculator, WBS tasks, milestones, grades & Excel sync.',
  keywords: [
    'UniTracker',
    'university application tracker',
    'MBA application tracker',
    'AI college application planner',
    'university deadline tracker India',
    'net price calculator study abroad',
    'MBA Wizards AI tools',
  ],
  alternates: {
    canonical: 'https://www.mbawizards.co.in/unitracker',
  },
  openGraph: {
    title: 'UniTracker: AI University Application Tracker | MBA Wizards',
    description:
      'Track official university deadlines, tuition & net-price calculations, milestones, WBS tasks, and grades across USA, UK, India, Australia & Germany.',
    url: 'https://www.mbawizards.co.in/unitracker',
    siteName: 'MBA Wizards',
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: 'https://www.mbawizards.co.in/images/unitracker/dashboard.png',
        width: 1080,
        height: 1920,
        alt: 'UniTracker Student Dashboard',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UniTracker: AI University Application Tracker | MBA Wizards',
    description:
      'AI-integrated university application planning for students, parents, counselors, and admins.',
    images: ['https://www.mbawizards.co.in/images/unitracker/dashboard.png'],
  },
};

export default function UniTrackerPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'UniTracker — University Application Tracker',
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'Web, Responsive Browser',
        url: 'https://uni-tracker.mbawizards.co.in/login',
        description:
          'Full-stack, AI-integrated university application planning platform tracking official deadlines, fees, scholarships, eligibility, milestones, WBS tasks, grades, and net-price calculations.',
        author: {
          '@type': 'EducationalOrganization',
          name: 'MBA Wizards',
          url: 'https://www.mbawizards.co.in',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.mbawizards.co.in/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'AI Tools',
            item: 'https://www.mbawizards.co.in/unitracker',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'UniTracker',
            item: 'https://www.mbawizards.co.in/unitracker',
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <UniTrackerClient />
    </>
  );
}
