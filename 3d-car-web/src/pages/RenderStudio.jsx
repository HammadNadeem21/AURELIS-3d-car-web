import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import CarShowroom from '../components/CarShowroom'
import { CAMERA_VIEWS, PAINT_BY_ID, PAINTS } from '../data/content'

/**
 * Utility route used to capture still frames of the live 3D studio for the
 * collection gallery and editorial imagery. Not linked from the main site.
 *
 * /render?paint=rosso&view=hero
 */
export default function RenderStudio() {
  const [params] = useSearchParams()
  const paintId = PAINT_BY_ID[params.get('paint')] ? params.get('paint') : PAINTS[0].id
  const viewId = CAMERA_VIEWS[params.get('view')] ? params.get('view') : 'hero'
  const request = useMemo(() => ({ view: viewId, nonce: 0 }), [viewId])

  return (
    <div className={`render-studio render-studio--${viewId}`}>
      <CarShowroom
        paintId={paintId}
        request={request}
        autoRotate={false}
        initialView={viewId}
        compact
        className="render-studio__showroom"
      />
    </div>
  )
}
