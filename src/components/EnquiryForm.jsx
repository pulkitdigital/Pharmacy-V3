import { useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { waLink } from '../lib/links.js'
import Button from './ui/Button.jsx'
import { Field } from './ui/Field.jsx'

const empty = { name: '', medicine: '', quantity: '', note: '' }

// Nothing is stored: the button opens WhatsApp with the message filled in.
export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const bind = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) })
  const message = `Hello, I want to check a medicine.\nName: ${form.name}\nMedicine: ${form.medicine}\nQuantity: ${form.quantity}\nNote: ${form.note}`

  return (
    <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field label="Your name" autoComplete="name" {...bind('name')} />
      <Field label="Medicine and strength" placeholder="As written on the prescription" {...bind('medicine')} />
      <Field label="Quantity" inputMode="numeric" {...bind('quantity')} />
      <Field label="Anything else" as="textarea" rows={3} {...bind('note')} />
      <Button href={waLink(message)}>
        <MessageCircle className="size-5" aria-hidden="true" /> Open in WhatsApp
      </Button>
      <p className="text-sm text-soft">
        This opens WhatsApp with your message filled in. You can attach a photo of the prescription there. Bring the original to collect the medicine.
      </p>
    </form>
  )
}
