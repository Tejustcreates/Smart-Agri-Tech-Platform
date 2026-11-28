export interface Language {
  code: string;
  label: string;
  native: string;
}

export const LANGUAGES: Language[] = [
  { code: 'en', label: 'English', native: 'English' },
  { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  { code: 'bn', label: 'Bengali', native: 'বাংলা' },
  { code: 'mr', label: 'Marathi', native: 'मराठी' },
  { code: 'te', label: 'Telugu', native: 'తెలుగు' },
  { code: 'ta', label: 'Tamil', native: 'தமிழ்' },
  { code: 'gu', label: 'Gujarati', native: 'ગુજરાતી' },
  { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
  { code: 'ml', label: 'Malayalam', native: 'മലയാളം' },
  { code: 'pa', label: 'Punjabi', native: 'ਪੰਜਾਬੀ' },
  { code: 'or', label: 'Odia', native: 'ଓଡ଼ିଆ' },
  { code: 'as', label: 'Assamese', native: 'অসমীয়া' },
  { code: 'ur', label: 'Urdu', native: 'اردو' },
  { code: 'kok', label: 'Konkani', native: 'कोंकणी' },
  { code: 'ks', label: 'Kashmiri', native: 'काश्मीरी' },
  { code: 'sa', label: 'Sanskrit', native: 'संस्कृतम्' },
  { code: 'sd', label: 'Sindhi', native: 'سنڌي' },
  { code: 'doi', label: 'Dogri', native: 'डोगरी' },
  { code: 'brx', label: 'Bodo', native: 'बोड़ो' },
  { code: 'mni', label: 'Manipuri', native: 'মৈতৈলোন্' },
  { code: 'ne', label: 'Nepali', native: 'नेपाली' },
  { code: 'si', label: 'Sinhala', native: 'සිංහල' },
];

export const TRANSLATE_LANGUAGES = [
  'en', 'hi', 'bn', 'mr', 'te', 'ta', 'gu', 'kn', 'ml', 'pa', 'or', 'as',
  'ur', 'ks', 'sa', 'sd', 'mni', 'ne', 'si',
].join(',');

const STORAGE_KEY = 'growsmart_language';
const COOKIE_NAME = 'googtrans';
const RELOAD_FLAG = 'growsmart_translate_reloaded';

export const getStoredLanguage = (): string => localStorage.getItem(STORAGE_KEY) || 'en';

export const storeLanguage = (code: string) => {
  localStorage.setItem(STORAGE_KEY, code);
};

export const hasTranslateCookie = (): boolean =>
  document.cookie.split(';').some((item) => item.trim().startsWith(`${COOKIE_NAME}=`));

export const setTranslateCookie = (code: string) => {
  document.cookie = `${COOKIE_NAME}=/en/${code}; path=/; SameSite=Lax`;
};

export const shouldReloadForTranslation = (): boolean => {
  if (sessionStorage.getItem(RELOAD_FLAG)) return false;
  sessionStorage.setItem(RELOAD_FLAG, '1');
  return true;
};

const getGoogleSelect = (): HTMLSelectElement | null =>
  document.querySelector<HTMLSelectElement>('select.goog-te-combo');

export const applyGoogleLanguage = (code: string, attempt = 0): void => {
  if (getStoredLanguage() !== code) return;

  const select = getGoogleSelect();
  const hasOption = select && Array.from(select.options).some((option) => option.value === code);
  if (select && hasOption) {
    if (select.value !== code) {
      select.value = code;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
    return;
  }

  if (attempt < 30) {
    window.setTimeout(() => applyGoogleLanguage(code, attempt + 1), 500);
  }
};
