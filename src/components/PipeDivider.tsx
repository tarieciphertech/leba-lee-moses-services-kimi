/**
 * Signature element: an animated "flow line" that reads as water moving
 * through a pipe / a leak-detection trace. Used between sections to tie
 * the page together as one continuous system, echoing the underground
 * detection service the company is known for.
 */
export default function PipeDivider({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const stroke = tone === 'light' ? '#1E88C7' : '#4FB3E8'
  return (
    <svg className="pipe-divider" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M0 20 L340 20 L370 6 L400 34 L430 6 L460 34 L490 20 L1200 20"
        fill="none"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <circle cx="400" cy="20" r="3.5" fill={stroke} opacity="0.8" />
    </svg>
  )
}
