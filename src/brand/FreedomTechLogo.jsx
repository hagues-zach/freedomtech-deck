/**
 * FreedomTechLogo
 * -------------------------------------------------------------
 * Renders the FreedomTech wordmark + eagle logo.
 * Uses the logo.png asset until we have an SVG version.
 *
 * Props:
 *   height   number    Rendered height in px (width scales to preserve ratio)
 *   variant  'full'    Full color logo on light backgrounds (default)
 *                      Future: 'mono-white' for use on navy/red surfaces
 *   alt      string    Alt text (default: 'FreedomTech CU Advisors')
 */

import { tokens } from '../brand/tokens.js';

export default function FreedomTechLogo({
  height = 80,
  variant = 'full',
  alt = 'FreedomTech CU Advisors',
  src = '/logo.png',
  style = {},
  ...rest
}) {
  return (
    <img
      src={src}
      alt={alt}
      style={{
        height,
        width: 'auto',
        display: 'block',
        // Subtle filter for mono-white variant (future use)
        filter: variant === 'mono-white' ? 'brightness(0) invert(1)' : 'none',
        ...style,
      }}
      {...rest}
    />
  );
}
