export const PROJECT_TYPE_LABELS: Record<string, string> = {
  web_app: 'Web App',
  mobile_app: 'Mobile App',
  open_source: 'Open Source',
  data: 'Data',
  ui_ux: 'UI/UX',
};

export const PROJECT_STATUS_LABELS: Record<string, string> = {
  building: 'Sedang dibangun',
  beta: 'Beta',
  active: 'Berjalan',
  completed: 'Selesai',
  planning: 'Dalam perencanaan',
  maintenance: 'Pemeliharaan',
};

export const ARTICLE_CATEGORY_LABELS: Record<string, string> = {
  karier: 'Karier',
  belajar: 'Belajar',
  produk: 'Produk',
  teknologi: 'Teknologi',
};

export const EVENT_STATUS_LABELS: Record<string, string> = {
  upcoming: 'Akan datang',
  open: 'Pendaftaran dibuka',
  completed: 'Selesai',
};

export const EVENT_FORMAT_LABELS: Record<string, string> = {
  offline: 'Tatap muka',
  online: 'Online',
  hybrid: 'Hybrid',
};

const dateFormatter = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});

export function formatDateId(date: Date): string {
  return dateFormatter.format(date);
}
