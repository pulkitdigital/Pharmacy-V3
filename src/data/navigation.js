import { FileText, House, Phone, Pill } from 'lucide-react'

export const mainNav = [
  { to: '/', label: 'Home' },
  { to: '/medicines', label: 'Medicines' },
  { to: '/services', label: 'Services' },
  { to: '/licence', label: 'Licence' },
  { to: '/guide', label: 'Guide' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

// Bottom bar on phones. Everything in moreNav opens from the "More" button.
export const tabNav = [
  { to: '/', label: 'Home', Icon: House },
  { to: '/medicines', label: 'Medicines', Icon: Pill },
  { to: '/licence', label: 'Licence', Icon: FileText },
  { to: '/contact', label: 'Contact', Icon: Phone },
]

export const moreNav = [
  { to: '/services', label: 'Services' },
  { to: '/pharmacists', label: 'Pharmacists' },
  { to: '/guide', label: 'Medicine guide' },
  { to: '/questions', label: 'Questions' },
  { to: '/about', label: 'About' },
  { to: '/returns', label: 'Returns' },
  { to: '/policies', label: 'Policies' },
  { to: '/privacy', label: 'Privacy' },
]

export const footerNav = [
  [
    { to: '/medicines', label: 'Medicines and prices' },
    { to: '/licence', label: 'Licence' },
    { to: '/pharmacists', label: 'Pharmacists' },
    { to: '/services', label: 'Services' },
    { to: '/guide', label: 'Medicine guide' },
  ],
  [
    { to: '/about', label: 'About' },
    { to: '/contact', label: 'Contact' },
    { to: '/questions', label: 'Common questions' },
    { to: '/returns', label: 'Returns' },
    { to: '/policies', label: 'Policies' },
    { to: '/privacy', label: 'Privacy' },
    { to: '/poster', label: 'Counter QR poster' },
  ],
]
