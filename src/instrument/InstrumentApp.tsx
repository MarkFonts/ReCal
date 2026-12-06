// Instrument-model entry. Gated behind ?ui=instrument; the classic app is the default.
import './tokens.css'
import '../../shared/src/corners.css'
import '../../shared/src/corners.js'    // the eased corner law is ON here (index.html: data-corners="eased"); this marks the pills so corners.css can clip their caps (CHROME.md "Corners")
import '../../shared/src/grid.css'     // the house grid (24 / 12 columns, the 3px line); only ?try=float adopts it
import '../../shared/src/color.css'    // the ramp, as DEFAULTS (wm-primitives). Layered,
                                       // so tokens.css always wins -- this only decides what
                                       // a token resolves to when nothing here defines it.
import '../../shared/src/type.css'
import '../../shared/src/motion.css'   // --dur-* (wm-primitives)
import '../../shared/src/editRail.css' // canonical edit-rail affordance (wm-primitives)
import { InstrumentProvider } from './InstrumentProvider'
import Shell from './Shell'

export default function InstrumentApp() {
  return (
    <div className="instrument-root">
      <InstrumentProvider>
        <Shell />
      </InstrumentProvider>
    </div>
  )
}
