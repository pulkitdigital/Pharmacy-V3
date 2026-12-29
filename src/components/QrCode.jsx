import { QRCodeSVG } from 'qrcode.react'
import site from '../data/site.json'

export default function QrCode({ className = '' }) {
  return (
    <QRCodeSVG
      value={`${site.url.replace(/\/$/, '')}/`}
      level="M"
      marginSize={3}
      title="QR code for this website"
      className={`h-auto ${className}`}
    />
  )
}
