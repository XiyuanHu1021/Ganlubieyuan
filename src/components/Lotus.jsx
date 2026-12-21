// 莲花标记：我到访过的空间
export default function Lotus({ size = 18 }) {
  return (
    <svg className="lotus" width={size} height={size} viewBox="0 0 24 24" aria-label="已到访">
      <g fill="currentColor">
        <path d="M12 3c2 2.6 2.6 6.2 0 10.5C9.4 9.2 10 5.6 12 3z" />
        <path d="M5.2 7.5c3 .6 5.4 3 6.3 6.5-3.6-.3-6-2.6-6.3-6.5z" opacity=".85" />
        <path d="M18.8 7.5c-3 .6-5.4 3-6.3 6.5 3.6-.3 6-2.6 6.3-6.5z" opacity=".85" />
        <path d="M2.5 12.5c2.8-.3 6 .8 9 3-3.4 1.2-6.8.4-9-3z" opacity=".65" />
        <path d="M21.5 12.5c-2.8-.3-6 .8-9 3 3.4 1.2 6.8.4 9-3z" opacity=".65" />
        <path d="M6 17.5c3.8 1.4 8.2 1.4 12 0-1.4 2-3.6 3-6 3s-4.6-1-6-3z" opacity=".5" />
      </g>
    </svg>
  )
}
