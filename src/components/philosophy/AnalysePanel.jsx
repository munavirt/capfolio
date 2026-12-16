import { ChartNoAxesColumnIncreasing } from 'lucide-react'
import Panel, { PanelCopy } from './Panel.jsx'
import MarketCandlestickChart from './MarketCandlestickChart.jsx'

export default function AnalysePanel({ geo, id }) {
  return (
    <div className="phx phx1">
      <Panel name="analyse" geo={geo} tone="dark">
        <MarketCandlestickChart id={id} />
        <span className="pha-sheen" aria-hidden />
        <PanelCopy icon={ChartNoAxesColumnIncreasing} num="01 / Analyse" title="Analyse" dark>
          Understand the market with a structured approach.
        </PanelCopy>
      </Panel>
    </div>
  )
}
