import type { Metadata } from 'next';
import CvSheet from '@components/CvSheet';
import { profile } from '@data/profile';

export const metadata: Metadata = {
    title: 'CV (Nederlands)',
    description: `Cv van ${profile.name}, ${profile.role} in Gent, België.`,
    alternates: { languages: { en: '/cv', nl: '/cv/nl' } },
};

export default function CvPageNl() {
    return <CvSheet lang="nl" />;
}
