export const SITE_TITLE = 'Drawn to the Breach';
export const SITE_DESCRIPTION = 'Illustrated stories about real cybercrime and practical explainers for everyday security.';
export const YOUTUBE_URL = 'https://www.youtube.com/@drawntothebreach';

export const SERIES = {
  episode: { title: 'Episodes', path: '/episodes/' },
  explainer: { title: 'But Why?', path: '/but-why/' },
  special: { title: 'Specials', path: '/specials/' },
  weekly: { title: 'This Week in Cyber', path: '/this-week-in-cyber/' },
} as const;

export const SOCIALS = [
  { icon: 'youtube', label: 'YouTube', url: YOUTUBE_URL },
  { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/drawntothebreach/' },
  { icon: 'tiktok', label: 'TikTok', url: 'https://www.tiktok.com/@drawntothebreach' },
  { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/drawntothebreach/' },
  { icon: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/drawntothebreach/' },
] as const;
