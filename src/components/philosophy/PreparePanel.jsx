import { Layers } from 'lucide-react'
import Panel, { PanelCopy } from './Panel.jsx'
import PreparationChecklist from './PreparationChecklist.jsx'

export default function PreparePanel({ geo }) {
  return (
    <div className="phx phx3">
      <Panel name="prepare" geo={geo} tone="light">
        <span className="pha-sheen" aria-hidden />
        <PanelCopy icon={Layers} num="03 / Prepare" title="Prepare">
          Build the right plan before you trade.
        </PanelCopy>
        <PreparationChecklist />
      </Panel>
    </div>
  )
}
