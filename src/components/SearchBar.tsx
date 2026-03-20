import { Search } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar({ placeholder }: { placeholder?: string }) {
  const navigate = useNavigate()

  return (
    <button className="search-bar" type="button" onClick={() => navigate('/discover')}>
      <Search size={18} />
      <span>{placeholder ?? 'Search topics, skills, or people'}</span>
    </button>
  )
}
