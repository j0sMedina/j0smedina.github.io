import { useReducedMotion } from 'framer-motion'
import { useWeather } from '../hooks/useWeather.jsx'

// The mood of a rainy day, drawn inside a dark section's background layers (see rain.css):
//   overcast : the section's lights dim, as if the sky were covered
//   mist     : soft bands of fog drifting slowly along the bottom
//   storm    : a slow warm swell of light, aguacero only (never a sharp flash)
// Nothing renders when it is dry, when the visitor switched the rain off, or with reduced motion.
export default function RainAtmosphere({ mist = false, storm = false }) {
  const { level } = useWeather()
  const reduce = useReducedMotion()
  if (!level || reduce) return null
  return (
    <>
      <div className="atmos atmos-overcast" aria-hidden="true" />
      {mist && (
        <div className="atmos atmos-mist" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      {storm && level === 3 && <div className="atmos atmos-storm" aria-hidden="true" />}
    </>
  )
}
