import englishPaths from '@/data/arabic-pairs.json';

export const clinicLanguagePairs = englishPaths.map((path) => ({
  en: path === '/' ? '/' : `${path}/`,
  ar: path === '/' ? '/ar/' : `/ar${path}/`,
}));

export function getClinicLanguagePair(pathname: string) {
  const path = pathname.replace(/\/+$/, '') + '/';
  return clinicLanguagePairs.find((pair) => pair.en === path || pair.ar === path);
}
