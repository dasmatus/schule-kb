// Externá maturita – Anglický jazyk (see src/components/Maturita/).
import React from 'react';
import SubjectPage from '@site/src/components/Maturita/SubjectPage';
import { SUBJECTS } from '@site/src/components/Maturita/data';

export default function Page() {
  return <SubjectPage subject={SUBJECTS.anj} />;
}
