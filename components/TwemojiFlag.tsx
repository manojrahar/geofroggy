import React from "react";

interface TwemojiFlagProps {
  code: string;
  size?: number;
  className?: string;
}

/**
 * Renders crisp Twemoji country flag imagery from an ISO 3166-1 alpha-2 country code.
 */
export default function TwemojiFlag({
  code,
  size = 24,
  className = "",
}: TwemojiFlagProps) {
  const [failed, setFailed] = React.useState<string>();
  const flag = React.useRef<HTMLImageElement>(null);
  const n = code?.toUpperCase();
  React.useEffect(() => {
    const image = flag.current;
    if (image?.complete && !image.naturalWidth) setFailed(n);
  }, [n]);
  if (!n || n.length !== 2) return null;
  const i = (127462 + n.charCodeAt(0) - 65).toString(16);
  const l = (127462 + n.charCodeAt(1) - 65).toString(16);
  const src = `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${i}-${l}.png`;

  if (failed === n) {
    return (
      <span role="img" aria-label={n} className={className} style={{ fontSize: size, lineHeight: 1 }}>
        {String.fromCodePoint(parseInt(i, 16), parseInt(l, 16))}
      </span>
    );
  }

  return (
    <img
      ref={flag}
      src={src}
      onError={() => setFailed(n)}
      alt={n}
      width={size}
      height={size}
      className={`rounded-sm inline-block shrink-0 ${className}`}
      loading="lazy"
    />
  );
}
