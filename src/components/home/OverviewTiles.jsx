import { helplines } from '../../data/guides.js'
import { useStock } from '../../context/StockContext.jsx'
import Section from '../ui/Section.jsx'
import Tile from '../ui/Tile.jsx'
import Button from '../ui/Button.jsx'
import LicenceTile from '../LicenceTile.jsx'
import PharmacistList from '../PharmacistList.jsx'
import QrCode from '../QrCode.jsx'

export default function OverviewTiles() {
  const { items, updated } = useStock()
  return (
    <Section className="grid gap-4 md:grid-cols-6 lg:grid-cols-12">
      <LicenceTile title="Licensed pharmacy" className="md:col-span-6 lg:col-span-7">
        <Button to="/licence" variant="white" className="mt-auto self-start">See licence details</Button>
      </LicenceTile>
      <Tile title="Registered pharmacists" className="md:col-span-6 lg:col-span-5">
        <PharmacistList />
      </Tile>
      <Tile title="This week's list" className="md:col-span-3 lg:col-span-4">
        <p className="text-[44px] leading-tight font-semibold text-brand">{items.length || '…'} items</p>
        <p className="mt-1 mb-4.5 text-soft">{updated && `Updated ${updated}`}</p>
        <Button to="/medicines" className="mt-auto self-start">See all medicines</Button>
      </Tile>
      <Tile className="flex-row! items-center gap-4.5 md:col-span-3 lg:col-span-4">
        <QrCode className="w-32 flex-none rounded-2xl" />
        <div>
          <h3 className="mb-1.5 text-[19px]">Scan and save</h3>
          <p className="text-soft">The same code is at our billing counter.</p>
        </div>
      </Tile>
      <Tile tone="peach" title="Complaint to UP FSDA" className="md:col-span-6 lg:col-span-4">
        <p className="text-[27px] leading-tight font-semibold whitespace-nowrap text-coral">{helplines[0].number}</p>
        <p className="mt-1.5 text-soft">Toll free, Monday to Friday, 10 am to 6 pm.</p>
      </Tile>
    </Section>
  )
}
