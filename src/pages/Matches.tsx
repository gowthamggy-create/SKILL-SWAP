import { Navigate } from 'react-router-dom'

/**
 * Matches page is no longer used in the new flow. Redirect to home.
 */
export default function Matches() {
  return <Navigate to="/home" replace />
}
