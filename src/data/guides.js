export const buySteps = [
  { icon: 'prescription', title: 'Bring the prescription', text: "It should show the doctor's name, registration number, date and your name." },
  { icon: 'pharmacist', title: 'Pharmacist checks it', text: 'Dose, allergies and other medicines you take are reviewed first.' },
  { icon: 'pack', title: 'Match the pack', text: 'Check the name, batch number and expiry date against your bill.' },
  { icon: 'bill', title: 'Keep the bill', text: 'You need it for a return, a complaint or an insurance claim.' },
]

export const stripPoints = [
  { title: 'Red line', text: 'Needs a prescription. Do not take it on your own.' },
  { title: 'Generic name', text: 'The actual medicine and its strength. Match it with the prescription.' },
  { title: 'Batch number', text: 'Must be the same on your bill. It helps trace a problem.' },
  { title: 'Expiry date', text: 'Usable up to the last day of this month. Do not take it after that.' },
  { title: 'MRP', text: 'The highest price you can be charged, taxes included.' },
  { title: 'Maker', text: 'The company responsible for the medicine.' },
]

export const storageZones = [
  { range: '2 to 8 °C', place: 'Fridge', color: '#2b8fd0', text: 'Unopened insulin, most vaccines, some eye drops. Main shelf, never the freezer.' },
  { range: 'Up to 25 or 30 °C', place: 'Cool, dry cupboard', color: '#2fa77a', text: 'Most tablets, capsules and syrups. The label says which limit applies.' },
  { range: 'Above 30 °C', place: 'Too hot', color: '#d9552f', text: 'Not in a parked car, near the stove or in sunlight.' },
]

export const helplines = [
  { title: 'Problem with a medicine or pharmacy', number: '1800 180 5533', text: 'UP Food Safety and Drug Administration, toll free. Monday to Friday, 10 am to 6 pm.' },
  { title: 'Charged too much', number: '1800 111 255', text: 'National Pharmaceutical Pricing Authority helpline for overcharging complaints.' },
  { title: 'Side effect from a medicine', number: '1800 180 3024', text: 'Pharmacovigilance Programme of India. Working days, 9 am to 5:30 pm. In an emergency, call 112.' },
]
