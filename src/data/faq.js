import site from './site.json'

// "list" is shown as bullet points, "text" as a paragraph.
export const faq = [
  { question: 'Can I order medicines online?', text: 'No. This website shows stock and prices only. A registered pharmacist dispenses medicines at the counter.' },
  { question: 'Do you accept prescriptions from other doctors?', text: 'Yes, any valid prescription from a registered medical practitioner.' },
  { question: 'Can I return medicines?', list: site.returns },
  { question: 'How often is the stock list updated?', text: 'Every week. Quantities can change between updates, so call us if you need something urgently.' },
  { question: 'How can I pay?', text: `${site.payment}.` },
]
