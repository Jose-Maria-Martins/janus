import type { CSSProperties } from 'react';

type Mark = 'wrap' | 'pill';

/** The segurinho logo: the mark, and the lowercase wordmark unless `wordmark` is false. */
export function Logo({ mark = 'wrap', size = 48, wordmark = true }: { mark?: Mark; size?: number; wordmark?: boolean }) {
  return (
    <span className={`sg-logo sg-logo-${mark}`} style={{ '--sg-logo-size': `${size}px` } as CSSProperties} role="img" aria-label="segurinho">
      <img className="sg-logo-mark" src={`/segurinho/brand/${mark}.png`} alt="" width={size} height={size} />
      {wordmark !== false && (
        <span className="sg-logo-word" aria-hidden="true">
          segurinho
        </span>
      )}
    </span>
  );
}

/** The app icon: the mark on a rounded tile. */
export function AppIcon({ mark = 'wrap', size = 84 }: { mark?: Mark; size?: number }) {
  const inner = Math.round(size * 0.68);
  return (
    <span
      className={`sg-appicon sg-appicon-${mark}`}
      style={{ width: size, height: size, borderRadius: Math.round(size / 6) }}
      role="img"
      aria-label="segurinho app icon"
    >
      <img src={mark === 'pill' ? '/segurinho/brand/pillReversed.png' : '/segurinho/brand/wrap.png'} alt="" style={{ width: inner, height: inner }} />
    </span>
  );
}
