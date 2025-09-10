import type { JSX } from "react"
import Card from "../Card/Card"

interface Props { }

const CardList: React.FC<Props> = (props: Props): JSX.Element => {
  return (
    <div>
      <Card companyName="APPLE" ticker="APPL" price={150} />
      <Card companyName="TESLA" ticker="TSLA" price={320} />
      <Card companyName="MICROSOFT" ticker="MSOFT" price={98} />
    </div>
  )
}

export default CardList