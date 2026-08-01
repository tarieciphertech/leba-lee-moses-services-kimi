import { Link } from 'react-router-dom'

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-2.5">
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="17" cy="17" r="16.5" stroke={light ? '#4FB3E8' : '#0B4F6C'} strokeOpacity="0.35" />
        <path
          d="M17 6C17 6 10 15.5 10 20.5C10 24.6 13.13 28 17 28C20.87 28 24 24.6 24 20.5C24 15.5 17 6 17 6Z"
          fill={light ? '#4FB3E8' : '#1E88C7'}
        />
        <path
          d="M13.5 21.5C13.5 23.9853 15.5147 26 18 26"
          stroke={light ? '#0B2836' : '#F5FAFB'}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      </svg>
      <span className={`font-display text-[15px] font-bold leading-tight tracking-tight ${light ? 'text-white' : 'text-depth-900'}`}>
        LEBA LEE MOSES
        <span className={`block font-mono text-[9px] font-medium uppercase tracking-[0.25em] ${light ? 'text-current-light' : 'text-current'}`}>
          Services
        </span>
      </span>
    </Link>
  )
}
