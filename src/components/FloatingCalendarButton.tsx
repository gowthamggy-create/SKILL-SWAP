import { Calendar } from 'lucide-react'

export default function FloatingCalendarButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="floating-calendar"
      type="button"
      aria-label="Open calendar"
      onClick={onClick}
    >
      <Calendar size={22} />
    </button>
  )
}
