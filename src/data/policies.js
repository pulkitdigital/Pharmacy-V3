import site from './site.json'

export const policies = [
  { title: 'Prescription medicines', text: 'Medicines marked as needing a prescription are dispensed only against a valid one from a registered medical practitioner.' },
  { title: 'When we may refuse', text: 'The pharmacist may refuse a prescription that is unclear, altered or out of date, and may call the doctor to confirm it.' },
  { title: 'Prices', text: 'The price on your bill is the final price and is never above the printed MRP.' },
  { title: 'Stock list', text: 'It is updated every week, so quantities can change between updates.' },
  { title: 'No online sale', text: 'This website shows information only. Medicines are dispensed at the counter by a registered pharmacist.' },
  { title: 'Not medical advice', text: 'Showing a medicine here is not advice to take it. Ask your doctor or our pharmacist.' },
]

export const privacy = [
  { title: 'On this website', text: 'There are no accounts and no cookies. What you type in the search or the form is not stored on the website.' },
  { title: 'On WhatsApp', text: 'A message you send goes to the pharmacy through WhatsApp and is used only to answer you.' },
  { title: 'Prescription photos', text: 'Send one only if you want us to check availability. Bring the original to the counter.' },
  { title: 'Delete a message', text: `Write to ${site.email} and we will delete your messages from our WhatsApp.` },
]
