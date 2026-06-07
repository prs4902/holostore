import React, { useState } from 'react';
import { LegalModal } from './LegalModal';
import { PRIVACY_POLICY, TERMS_CONDITIONS } from '../../constants/legal';

export const FooterLegal: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <div className="flex gap-8 text-sm dark:text-slate-500 text-slate-400">
        <button
          onClick={() => setActiveModal('privacy')}
          className="dark:hover:text-white hover:text-slate-900 transition-colors cursor-pointer"
        >
          Privacy
        </button>
        <button
          onClick={() => setActiveModal('terms')}
          className="dark:hover:text-white hover:text-slate-900 transition-colors cursor-pointer"
        >
          Terms
        </button>
        <a href="#" className="dark:hover:text-white hover:text-slate-900 transition-colors">Contact</a>
      </div>

      <LegalModal
        isOpen={activeModal === 'privacy'}
        onClose={() => setActiveModal(null)}
        title={PRIVACY_POLICY.title}
        lastUpdated={PRIVACY_POLICY.lastUpdated}
        sections={PRIVACY_POLICY.sections}
      />

      <LegalModal
        isOpen={activeModal === 'terms'}
        onClose={() => setActiveModal(null)}
        title={TERMS_CONDITIONS.title}
        lastUpdated={TERMS_CONDITIONS.lastUpdated}
        sections={TERMS_CONDITIONS.sections}
      />
    </>
  );
};
