import { createContext, useContext } from 'react'

export const TeamsContext = createContext(null)

export function useTeams() {
  const context = useContext(TeamsContext)
  if (!context) {
    throw new Error('useTeams must be used inside a TeamsProvider')
  }
  return context
}
