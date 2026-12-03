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
  const n = code?.toUpperCase();
  if (!n || n.length !== 2) return null;
  const i = (127462 + n.charCodeAt(0) - 65).toString(16);
  const l = (127462 + n.charCodeAt(1) - 65).toString(16);
  const src = `https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/${i}-${l}.png`;

  return (
    <img
      src={src}
      alt={n}
      width={size}
      height={size}
      className={`rounded-sm inline-block shrink-0 ${className}`}
      loading="lazy"
    />
  );
}
