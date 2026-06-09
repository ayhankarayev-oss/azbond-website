// Admin content types and localStorage helpers

export type NewsItem = {
  id: string
  title: string
  date: string
  excerpt: string
  content: string
  imageUrl?: string
  tag?: string
}

export type Partner = {
  id: string
  name: string
  logoUrl: string
  website: string
}

export type SlideItem = {
  id: string
  imageUrl: string
  title: string
  subtitle: string
}

export type AdminContent = {
  phone: string
  whatsapp: string
  email: string
  address: string
  youtubeUrl: string
  // EmailJS config (get free credentials at emailjs.com)
  emailjsServiceId: string
  emailjsTemplateId: string
  emailjsPublicKey: string
  heroSlides: SlideItem[]
  partners: Partner[]
  news: NewsItem[]
}

export const defaultContent: AdminContent = {
  phone: '*1155',
  whatsapp: '+994501234567',
  email: 'info@azbond.az',
  address: 'Bakı-Şamaxı magistralı, 12 km, Bakı',
  youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  emailjsServiceId: '',
  emailjsTemplateId: '',
  emailjsPublicKey: '',
  heroSlides: [
    { id: '1', imageUrl: '', title: '', subtitle: '' },
    { id: '2', imageUrl: '', title: '', subtitle: '' },
    { id: '3', imageUrl: '', title: '', subtitle: '' },
  ],
  partners: [
    { id: '1', name: 'AZAL CARGO', logoUrl: '', website: '#' },
    { id: '2', name: 'SILK WAY', logoUrl: '', website: '#' },
    { id: '3', name: 'SOCAR', logoUrl: '', website: '#' },
    { id: '4', name: 'MAERSK', logoUrl: '', website: '#' },
    { id: '5', name: 'DHL EXPRESS', logoUrl: '', website: '#' },
    { id: '6', name: 'BAKU FEZ', logoUrl: '', website: '#' },
  ],
  news: [
    {
      id: '1',
      title: 'Yeni Soyuducu Anbar Bölməsi Açıldı',
      date: '2025-05-15',
      excerpt: 'AzBond 2025-ci ildə yeni 1,500 m² soyuducu bölmə xidmətinə başladı.',
      content: 'AzBond 2025-ci ildə yeni 1,500 m² soyuducu bölmə xidmətinə başladı. Bu bölmə ərzaq məhsulları, dərmanlar və digər həssas malların saxlanması üçün nəzərdə tutulub.',
    },
    {
      id: '2',
      title: 'ISO 45001 Sertifikatı Alındı',
      date: '2025-03-10',
      excerpt: 'AzBond əmək təhlükəsizliyi sahəsində ISO 45001:2018 sertifikatına layiq görüldü.',
      content: 'Şirkətimiz beynəlxalq əmək təhlükəsizliyi standartlarına uyğunluq nəticəsində ISO 45001:2018 sertifikatını aldı.',
    },
    {
      id: '3',
      title: 'WMS Sistemi Güncəlləndi',
      date: '2025-01-20',
      excerpt: 'Müştərilərə daha yaxşı xidmət göstərmək üçün anbar idarəetmə sistemimiz tam yeniləndi.',
      content: 'Yeni WMS sistemi daha sürətli barkod skaneri, mobil dəstək və real vaxt hesabatlar təqdim edir.',
    },
  ],
}

export function loadAdminContent(): AdminContent {
  if (typeof window === 'undefined') return defaultContent
  try {
    const saved = localStorage.getItem('azbond_admin_content')
    if (!saved) return defaultContent
    return { ...defaultContent, ...JSON.parse(saved) }
  } catch {
    return defaultContent
  }
}

export function saveAdminContent(content: AdminContent): void {
  localStorage.setItem('azbond_admin_content', JSON.stringify(content))
}

export function useAdminContent(): AdminContent {
  if (typeof window === 'undefined') return defaultContent
  return loadAdminContent()
}
