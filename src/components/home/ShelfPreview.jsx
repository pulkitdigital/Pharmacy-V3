import { useStock } from '../../context/StockContext.jsx'
import Section from '../ui/Section.jsx'
import Heading from '../ui/Heading.jsx'
import Button from '../ui/Button.jsx'
import MedicineGrid from '../stock/MedicineGrid.jsx'
import StockNote from '../stock/StockNote.jsx'
import StockStatus from '../stock/StockStatus.jsx'

export default function ShelfPreview({ count = 9 }) {
  const { items } = useStock()
  return (
    <Section>
      <Heading action={<Button to="/medicines" variant="soft">See all {items.length || ''}</Button>}>On the shelf now</Heading>
      <StockStatus>
        <MedicineGrid items={items.slice(0, count)} />
        <StockNote />
      </StockStatus>
    </Section>
  )
}
