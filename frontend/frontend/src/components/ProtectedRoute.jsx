import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken')
  const isAuthenticated = token && token.length > 0
  
  // Vérifier si le token est encore valide (optionnel)
  const isTokenValid = () => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.exp * 1000 > Date.now()
    } catch {
      return false
    }
  }

  if (!isAuthenticated || (token && !isTokenValid())) {
    localStorage.removeItem('adminToken')
    return <Navigate to="/" replace />
  }

  return children
}

export default ProtectedRoute