// Page textures. They are pre-rendered images (see src/assets/textures/README.md), not live SVG
// filters: a lighting filter over a whole section is costly, and on some GPUs it is drawn in blocks
// that leave a 1px seam across the page.
// The grain overlay is fixed so it never repaints on scroll.
export default function Textures() {
  return <div aria-hidden="true" className="grain-overlay" />
}

// A texture layer for one section ('stone' or 'paper').
export function TextureLayer({ type = 'stone', className = '' }) {
  return <div aria-hidden="true" className={`texture-layer texture-${type} ${className}`} />
}

