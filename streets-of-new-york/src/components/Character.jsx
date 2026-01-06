import { CHARACTER_STYLE_BY_KEY } from '../characterTypes.js'
import './StreetScene.css'

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

export function Character({ id, typeKey, lane, durationSec, delaySec, scale, onExit }) {
  const palette = CHARACTER_STYLE_BY_KEY[typeKey] ?? CHARACTER_STYLE_BY_KEY.black_woman_afro
  const laneIndex = clamp(Number(lane ?? 0), 0, 8)

  const style = {
    '--skin': palette.skin,
    '--hair': palette.hair,
    '--top': palette.top,
    '--bottom': palette.bottom,
    '--shoes': palette.shoes,
    '--accent': palette.accent,
    '--duration': `${durationSec ?? 10}s`,
    '--delay': `${delaySec ?? 0}s`,
    '--scale': String(scale ?? 1),
    '--lane': `${8 + laneIndex * 18}px`,
  }

  const label =
    typeKey === 'black_woman_afro'
      ? 'Black woman with afro hair'
      : typeKey === 'white_woman_blonde'
        ? 'White woman with blonde hair'
        : typeKey === 'man_afro_big_beard'
          ? 'Man with an afro and a large beard'
          : typeKey === 'girl_light_skin_curly'
            ? 'Little light-skinned girl with curly hair'
            : 'Elderly man with a very long beard and a cane'

  return (
    <div
      className={`character character--${typeKey}`}
      style={style}
      role="img"
      aria-label={label}
      onAnimationEnd={(e) => {
        if (e.animationName === 'walk-across') onExit?.(id)
      }}
    >
      <div className="person">
        <div className="person__head">
          <div className="person__hair" />
          <div className="person__face" />
          <div className="person__beard" />
        </div>
        <div className="person__torso" />
        <div className="person__legs">
          <div className="leg leg--left" />
          <div className="leg leg--right" />
        </div>
        <div className="person__cane" aria-hidden="true" />
      </div>
    </div>
  )
}

