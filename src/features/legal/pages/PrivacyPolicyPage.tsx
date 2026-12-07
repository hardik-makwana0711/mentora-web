import { useTranslation } from 'react-i18next';
import { LegalPageLayout } from '@/features/legal/components/LegalPageLayout';
import {
  privacyPolicyIntro,
  privacyPolicyLastUpdated,
  privacyPolicySections,
} from '@/features/legal/content/privacy-policy';
import {
  privacyPolicyIntroTr,
  privacyPolicyLastUpdatedTr,
  privacyPolicySectionsTr,
} from '@/features/legal/content/privacy-policy.tr';
import { useStrings } from '@/constants/strings';

export default function PrivacyPolicyPage() {
  const tr = useStrings();
  const { i18n } = useTranslation();
  const isTurkish = (i18n.resolvedLanguage ?? i18n.language ?? '').startsWith('tr');
  return (
    <LegalPageLayout
      title={tr.privacyPolicy}
      lastUpdated={isTurkish ? privacyPolicyLastUpdatedTr : privacyPolicyLastUpdated}
      intro={isTurkish ? privacyPolicyIntroTr : privacyPolicyIntro}
      sections={isTurkish ? privacyPolicySectionsTr : privacyPolicySections}
    />
  );
}
