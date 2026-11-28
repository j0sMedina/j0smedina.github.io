// SVG filters used as textures across the page. Rendered once; sections
// reference them with filter="url(#stone)" / "url(#paper)".
// The grain overlay is fixed so it never repaints on scroll.
export default function Textures() {
  return (
    <>
      <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute' }}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <filter id="stone" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.011" numOctaves="5" seed="11" />
          <feDiffuseLighting lightingColor="#D4A95C" surfaceScale="2.6">
            <feDistantLight azimuth="225" elevation="38" />
          </feDiffuseLighting>
        </filter>
        <filter id="paper" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.02 0.5" numOctaves="2" seed="3" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 .52  0 0 0 0 .38  0 0 0 0 .16  0 0 0 -.9 .55"
          />
        </filter>
      </svg>
      <svg aria-hidden="true" className="grain-overlay">
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </>
  )
}

// A texture layer for one section.
export function TextureLayer({ type = 'stone', className = '' }) {
  return (
    <svg aria-hidden="true" className={`texture-layer texture-${type} ${className}`}>
      <rect width="100%" height="100%" filter={`url(#${type})`} />
    </svg>
  )
}
