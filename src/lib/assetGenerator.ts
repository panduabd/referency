// Plain Solid Gray Asset Generator for Referency Prototypes
// Pure flat neutral gray (#E5E7EB / #D4D4D8) placeholder as requested ("abu polos")

export const createLightGrayAsset = (
  _brandName?: string,
  _title?: string,
  _slideIndex: number = 1,
  _totalSlides: number = 4,
  _variant?: string
): string => {
  // Pure flat plain solid gray SVG - no illustrations, no wireframe lines, no text
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" width="800" height="1000">
    <rect width="800" height="1000" fill="#E5E7EB"/>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};
