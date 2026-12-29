import { Plus } from 'lucide-react'
import { faq } from '../data/faq.js'

export default function FaqList() {
  return faq.map(({ question, text, list }) => (
    <details key={question} className="group border-b border-line">
      <summary className="flex list-none items-center justify-between gap-4 py-4.5 text-lg font-semibold">
        {question}
        <Plus aria-hidden="true" className="flex-none text-brand transition-transform group-open:rotate-45" />
      </summary>
      <div className="pb-4.5 text-soft">
        {text && <p>{text}</p>}
        {list && <ul className="list-disc space-y-1 pl-5 marker:text-brand">{list.map((line) => <li key={line}>{line}</li>)}</ul>}
      </div>
    </details>
  ))
}
