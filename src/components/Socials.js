import { Mail, MessageCircle, Instagram, Linkedin, Github } from 'lucide-react'
export const socials = (d) => [
  ['Email', d.email, d.email && `mailto:${d.email}`, Mail],
  ['WhatsApp', d.whatsapp && `+${d.whatsapp}`, d.whatsapp && `https://wa.me/${d.whatsapp}`, MessageCircle],
  ['Instagram', 'Lihat profil', d.instagram, Instagram],
  ['LinkedIn', 'Lihat profil', d.linkedin, Linkedin],
  ['GitHub', 'Lihat kode', d.github, Github],
].map(([label, value, href, Icon]) => ({ label, value, href, Icon }))
export const external = (href) => href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}
