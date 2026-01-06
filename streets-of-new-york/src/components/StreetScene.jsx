import './StreetScene.css'
import { Character } from './Character.jsx'

export function StreetScene({ characters, onCharacterExit }) {
  return (
    <section className="scene" aria-label="New York City street scene">
      <div className="scene__sky" aria-hidden="true" />

      <div className="scene__city" aria-hidden="true">
        <div className="skyline">
          <div className="building building--tall" />
          <div className="building building--mid" />
          <div className="building building--tall2" />
          <div className="building building--short" />
          <div className="building building--mid2" />
          <div className="building building--tall3" />
        </div>

        <div className="storefronts">
          <div className="store store--bodega">
            <div className="store__sign">BODEGA</div>
            <div className="store__windows" />
          </div>
          <div className="store store--deli">
            <div className="store__sign">DELI</div>
            <div className="store__windows" />
          </div>
          <div className="store store--shop">
            <div className="store__sign">SHOP</div>
            <div className="store__windows" />
          </div>
        </div>
      </div>

      <div className="scene__street" aria-hidden="true">
        <div className="street__curb street__curb--top" />

        <div className="crosswalk">
          <div className="crosswalk__stripe" />
          <div className="crosswalk__stripe" />
          <div className="crosswalk__stripe" />
          <div className="crosswalk__stripe" />
          <div className="crosswalk__stripe" />
          <div className="crosswalk__stripe" />
        </div>

        <div className="signals">
          <div className="signal">
            <div className="signal__label signal__label--walk">WALK</div>
            <div className="signal__label signal__label--stop">STOP</div>
          </div>
          <div className="signal signal--right">
            <div className="signal__label signal__label--walk">WALK</div>
            <div className="signal__label signal__label--stop">STOP</div>
          </div>
        </div>

        <div className="street__curb street__curb--bottom" />
      </div>

      <div className="scene__characters" aria-label="Walking characters">
        {characters.map((c) => (
          <Character key={c.id} {...c} onExit={onCharacterExit} />
        ))}
      </div>
    </section>
  )
}

