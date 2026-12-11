/* OFFICIAL BRAND ASSETS — supplied logo files, used as delivered.
   frontend/public/assets/brand/cengen-mark.png        (icon mark, 353x325)
   frontend/public/assets/brand/cengen-logo-full.png   (horizontal lockup, 922x240)
   The .webp files beside them are pixel-identical lossless conversions of the
   same artwork (smaller downloads); browsers without WebP fall back to the PNG.
   Nothing here is redrawn: every usage renders the supplied artwork. */

export const CMark = ({ size = 34, className = "", id = "cm" }) => (
  <picture style={{ display: "contents" }}>
    <source srcSet="/assets/brand/cengen-mark.webp" type="image/webp" />
    <img
      src="/assets/brand/cengen-mark.png"
      width={size}
      height={Math.round((size * 325) / 353)}
      className={className}
      alt="Cengen AI symbol"
      decoding="async"
      data-testid={`cengen-mark-${id}`}
    />
  </picture>
);

export const Wordmark = ({ className = "", markSize = 30 }) => (
  <picture style={{ display: "contents" }}>
    <source srcSet="/assets/brand/cengen-logo-full.webp" type="image/webp" />
    <img
      src="/assets/brand/cengen-logo-full.png"
      width={Math.round((markSize * 922) / 240)}
      height={markSize}
      style={{ height: markSize, width: "auto" }}
      className={className}
      alt="Cengen AI"
      decoding="async"
      data-testid="cengen-wordmark"
    />
  </picture>
);
