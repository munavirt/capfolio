import { Shield } from 'lucide-react'
import Panel, { PanelCopy } from './Panel.jsx'
import ChessKingVisual from './ChessKingVisual.jsx'

export default function ManagePanel({ geo, king }) {
  return (
    <div className="phx phx2">
      <Panel name="manage" geo={geo} tone="mid" extra={<ChessKingVisual king={king} />}>
        <span className="pha-sheen" aria-hidden />
        <PanelCopy icon={Shield} num="02 / Manage" title="Manage">
          Control risk and protect your capital.
        </PanelCopy>
      </Panel>
    </div>
  )
}
