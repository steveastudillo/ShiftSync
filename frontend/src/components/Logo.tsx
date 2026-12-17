export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        width="40"
        height="44"
        viewBox="0 0 40 44"
        aria-hidden="true"
      >
        <path
          d="M4 10 L24 1 L37 6 L17 15 Z"
          fill="#ff1838"
        />
        <path
          d="M4 10 L17 15 L17 27 L4 22 Z"
          fill="#ac0923"
        />
        <path
          d="M4 22 L17 16 L36 23 L23 29 Z"
          fill="#ef102b"
        />
        <path
          d="M23 29 L36 23 L36 35 L23 41 Z"
          fill="#ca0c27"
        />
        <path
          d="M3 36 L23 27 L36 35 L16 43 Z"
          fill="#ff1838"
        />
      </svg>

      <span className="text-2xl font-bold tracking-tight">
        ShiftSync
      </span>
    </div>
  )
}