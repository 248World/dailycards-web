'use client';
import { useT } from './I18n';

export default function PrintButton() {
  const { t } = useT();
  return <button type="button" className="btn btn-primary" onClick={() => window.print()}>{t('Print or save as PDF')}</button>;
}
