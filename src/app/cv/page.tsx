import type { Metadata } from 'next';
import CvSheet from '@components/CvSheet';
import { profile } from '@data/profile';

export const metadata: Metadata = {
    title: 'CV',
    description: `CV of ${profile.name}, ${profile.role} in ${profile.location}.`,
    alternates: { languages: { en: '/cv', nl: '/cv/nl' } },
};

export default function CvPage() {
    return <CvSheet lang="en" />;
}
