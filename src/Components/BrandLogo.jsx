import React, { useId } from "react";

/**
 * Custom HR App-Tile brand mark for Hamid Rza.
 */
export default function BrandLogo({ className = "w-9 h-9" }) {
  const gradId = useId();

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${gradId})`}
        d="M 64 16 H 192 A 48 48 0 0 1 240 64 V 192 A 48 48 0 0 1 192 240 H 64 A 48 48 0 0 1 16 192 V 64 A 48 48 0 0 1 64 16 Z"
      />
      <path
        fill="none"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="3"
        d="M 68 28 H 188 A 40 40 0 0 1 228 68 V 188 A 40 40 0 0 1 188 228 H 68 A 40 40 0 0 1 28 188 V 68 A 40 40 0 0 1 68 28 Z"
      />
      <path
        fill="#ffffff"
        fillRule="evenodd"
        d="M 54 78 L 68 64 L 82 64 L 82 116 L 116 116 L 116 64 L 166 64 A 38 38 0 0 1 204 102 A 38 38 0 0 1 168 140 L 208 192 L 176 192 L 140 142 L 140 192 L 116 192 L 116 138 L 82 138 L 82 192 L 54 192 Z M 142 86 L 142 118 L 164 118 A 16 16 0 0 0 164 86 Z"
      />
      <path
        fill="#ffffff"
        d="M 198 44 L 202 54 L 212 58 L 202 62 L 198 72 L 194 62 L 184 58 L 194 54 Z"
      />
    </svg>
  );
}
