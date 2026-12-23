import { TICKER_ITEMS } from '../data/content'
import { DiamondIcon } from './Icons'

export default function Ticker({
  items = TICKER_ITEMS,
  duration = 38,
  theme = 'accent',
  reverse = false,
  className = '',
}) {
  const group = [...items, ...items]

  return (
    <div className={`ticker ticker--${theme} ${className}`.trim()} aria-hidden="true">
      <div
        className={`ticker__track ${reverse ? 'ticker__track--reverse' : ''}`}
        style={{ '--ticker-duration': `${duration}s` }}
      >
        {[0, 1].map((copy) => (
          <div className="ticker__group" key={copy}>
            {group.map((item, index) => (
              <span className="ticker__item" key={`${copy}-${index}`}>
                {item}
                <DiamondIcon size={12} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
