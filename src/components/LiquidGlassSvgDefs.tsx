import { useEffect, useState } from 'react'

/**
 * Generates radial / capsule height-gradient displacement maps on an offscreen canvas
 * using the exact quarter-circle rim optics from yetai-boli:
 * - R channel encodes X normal displacement (128 = neutral)
 * - G channel encodes Y normal displacement (128 = neutral)
 * When applied via SVG <feDisplacementMap> inside backdrop-filter: url(#...),
 * live DOM text & colors scrolling behind the navbar or lens literally bend at the rim!
 */
function buildDisplacementDataUrl(
  w: number,
  h: number,
  rimRatio: number,
  domeStrength: number
): string {
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''

  const img = ctx.createImageData(w, h)
  const data = img.data
  const rx = w / 2
  const ry = h / 2
  const radius = Math.min(rx, ry)
  const rim = Math.max(4, radius * rimRatio)

  // Signed distance to capsule / circle centered at (rx, ry)
  const sdCapsule = (x: number, y: number) => {
    const qx = Math.abs(x - rx) - (rx - radius)
    const qy = Math.abs(y - ry) - (ry - radius)
    const mx = Math.max(qx, 0)
    const my = Math.max(qy, 0)
    return Math.min(Math.max(qx, qy), 0) + Math.hypot(mx, my) - radius
  }

  const heightAt = (x: number, y: number) => {
    const d = sdCapsule(x, y)
    if (d > 0) return 0
    const t = Math.min(1, Math.max(0, -d / rim))
    const arc = Math.sqrt(Math.max(0, 1 - (1 - t) * (1 - t)))
    const ux = (x - rx) / rx
    const uy = (y - ry) / ry
    const dome = domeStrength * Math.max(0, 1 - (ux * ux + uy * uy))
    return arc + dome
  }

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = (y * w + x) * 4
      const d = sdCapsule(x, y)
      if (d > 0) {
        data[idx] = 128
        data[idx + 1] = 128
        data[idx + 2] = 128
        data[idx + 3] = 255
        continue
      }
      const hx = heightAt(Math.min(w - 1, x + 1), y) - heightAt(Math.max(0, x - 1), y)
      const hy = heightAt(x, Math.min(h - 1, y + 1)) - heightAt(x, Math.max(0, y - 1))

      // Normal points outward near rim -> bends background inward/outward like real glass
      const nx = Math.max(-1, Math.min(1, -hx * 3.2))
      const ny = Math.max(-1, Math.min(1, -hy * 3.2))

      data[idx] = Math.round(128 + nx * 127)
      data[idx + 1] = Math.round(128 + ny * 127)
      data[idx + 2] = 128
      data[idx + 3] = 255
    }
  }

  ctx.putImageData(img, 0, 0)
  return canvas.toDataURL('image/png')
}

export function LiquidGlassSvgDefs() {
  const [maps, setMaps] = useState<{ bar: string; lens: string } | null>(null)

  useEffect(() => {
    const bar = buildDisplacementDataUrl(320, 64, 0.42, 0.04)
    const lens = buildDisplacementDataUrl(220, 220, 0.36, 0.28)
    setMaps({ bar, lens })
  }, [])

  if (!maps) return null

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 h-0 w-0 opacity-0"
    >
      <defs>
        {/* Capsule Navbar / Dock real optical rim refraction + subtle chromatic split */}
        <filter
          id="lg-bar-refract"
          x="0%"
          y="0%"
          width="100%"
          height="100%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={maps.bar}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="dispMap"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="dispMap"
            scale="22"
            xChannelSelector="R"
            yChannelSelector="G"
            result="refracted"
          />
          <feGaussianBlur in="refracted" stdDeviation="1.2" />
        </filter>

        {/* Circular Easter Egg Liquid Loupe Lens: strong magnification + RGB prism dispersion */}
        <filter
          id="lg-lens-refract"
          x="-10%"
          y="-10%"
          width="120%"
          height="120%"
          colorInterpolationFilters="sRGB"
        >
          <feImage
            href={maps.lens}
            x="0"
            y="0"
            width="100%"
            height="100%"
            preserveAspectRatio="none"
            result="lensMap"
          />
          {/* Red channel refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="34"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispR"
          />
          <feColorMatrix
            in="dispR"
            type="matrix"
            values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="rOut"
          />
          {/* Green channel refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="42"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispG"
          />
          <feColorMatrix
            in="dispG"
            type="matrix"
            values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
            result="gOut"
          />
          {/* Blue channel refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="lensMap"
            scale="50"
            xChannelSelector="R"
            yChannelSelector="G"
            result="dispB"
          />
          <feColorMatrix
            in="dispB"
            type="matrix"
            values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            result="bOut"
          />
          <feBlend in="rOut" in2="gOut" mode="screen" result="rgOut" />
          <feBlend in="rgOut" in2="bOut" mode="screen" />
        </filter>
      </defs>
    </svg>
  )
}
