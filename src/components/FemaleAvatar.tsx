// Female customer-service avatar (inline SVG, works at any size)
export default function FemaleAvatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="OUSUN customer service">
      {/* background circle */}
      <circle cx="24" cy="24" r="24" fill="#2B4C7E" />
      {/* hair */}
      <path
        d="M24 9c-5.2 0-9 3.8-9 9 0 1.6.4 3.1 1.1 4.4-.9 1.8-1.6 4-1.6 6.1 0 2.6.8 4.9 2.2 6.6-.8.8-1.2 2-1.2 3.2V43h17v-4.7c0-1.2-.4-2.4-1.2-3.2 1.4-1.7 2.2-4 2.2-6.6 0-2.1-.7-4.3-1.6-6.1.7-1.3 1.1-2.8 1.1-4.4 0-5.2-3.8-9-9-9z"
        fill="#5A3A22"
      />
      {/* face */}
      <path d="M17 24c-1.5 2.5-2.6 5.3-2.6 8 0 1.9.6 3.7 1.6 5.1.9 1.3 2.3 2.1 3.8 2.1h8.4c1.5 0 2.9-.8 3.8-2.1 1-1.4 1.6-3.2 1.6-5.1 0-2.7-1.1-5.5-2.6-8l-6.8-1.5L17 24z" fill="#F0C9A8" />
      {/* eyes */}
      <circle cx="20" cy="27" r="1.4" fill="#2B4C7E" />
      <circle cx="28" cy="27" r="1.4" fill="#2B4C7E" />
      {/* eyebrows */}
      <path d="M18.5 24.5c.8-.5 2.2-.5 3 0M26.5 24.5c.8-.5 2.2-.5 3 0" stroke="#7A4A2A" strokeWidth="0.9" strokeLinecap="round" />
      {/* smile */}
      <path d="M21 31c1.8 1.4 4.2 1.4 6 0" stroke="#C77B4F" strokeWidth="1.1" strokeLinecap="round" />
      {/* professional collar */}
      <path d="M17 42c0-4.4 3.1-7 7-7s7 2.6 7 7H17z" fill="#F0C9A8" />
      <path d="M24 35l-2.8-2.5c-1.5 1-2.4 2.6-2.6 4.2h10.8c-.2-1.6-1.1-3.2-2.6-4.2L24 35z" fill="#1F3A5F" />
    </svg>
  );
}
