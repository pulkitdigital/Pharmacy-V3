// Works out who is on duty from text such as "8 am to 4 pm", in Indian time.
function toHour(text) {
  const m = text.trim().match(/^(\d+)(?::(\d+))?\s*(am|pm)$/i)
  if (!m) return null
  return (Number(m[1]) % 12) + (/pm/i.test(m[3]) ? 12 : 0) + (Number(m[2]) || 0) / 60
}

export function indiaHour(date = new Date()) {
  const [h, m] = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  })
    .format(date)
    .split(':')
  return Number(h) + Number(m) / 60
}

export function isOnDuty(shift, now) {
  const [start, end] = shift.split(/\s+to\s+/i).map(toHour)
  if (start == null || end == null) return false
  return start < end ? now >= start && now < end : now >= start || now < end
}
