import { useEffect } from 'react';

const ACTIVE_FAVICON = '/logo.png';
const INACTIVE_FAVICON = '/logo-white.png';

/**
 * Alterna o favicon entre a versão principal e a versão clara
 * quando a aba perde ou recupera o foco.
 */
export function useDynamicFavicon(): void {
  useEffect(() => {
    const favicon = document.getElementById('favicon') as HTMLLinkElement | null;
    if (!favicon) return;

    const handleBlur = () => {
      favicon.href = INACTIVE_FAVICON;
    };

    const handleFocus = () => {
      favicon.href = ACTIVE_FAVICON;
    };

    window.addEventListener('blur', handleBlur);
    window.addEventListener('focus', handleFocus);

    return () => {
      window.removeEventListener('blur', handleBlur);
      window.removeEventListener('focus', handleFocus);
    };
  }, []);
}
