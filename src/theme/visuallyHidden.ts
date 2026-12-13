/**
 * Hides content visually while keeping it available to screen readers.
 * Units are explicit strings on purpose: in MUI's sx a bare `1` means 100%
 * and a bare margin number is a spacing multiple, not pixels.
 */
export const visuallyHidden = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: 0,
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  clipPath: 'inset(50%)',
  whiteSpace: 'nowrap',
  border: 0,
} as const;
