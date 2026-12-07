import { useTranslation } from 'react-i18next';
import { LegalPageLayout } from '@/features/legal/components/LegalPageLayout';
import {
  termsIntro,
  termsLastUpdated,
  termsSections,
} from '@/features/legal/content/terms-and-conditions';
import {
  termsIntroTr,
  termsLastUpdatedTr,
  termsSectionsTr,
} from '@/features/legal/content/terms-and-conditions.tr';
import { useStrings } from '@/constants/strings';

export default function TermsAndConditionsPage() {
  const tr = useStrings();
  const { i18n } = useTranslation();
  const isTurkish = (i18n.resolvedLanguage ?? i18n.language ?? '').startsWith('tr');
  return (
    <LegalPageLayout
      title={tr.termsAndConditions}
      lastUpdated={isTurkish ? termsLastUpdatedTr : termsLastUpdated}
      intro={isTurkish ? termsIntroTr : termsIntro}
      sections={isTurkish ? termsSectionsTr : termsSections}
    />
  );
}
