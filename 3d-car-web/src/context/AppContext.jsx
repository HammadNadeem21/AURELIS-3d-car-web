import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [paintId, setPaintId] = useState('bianco')
  const [reserveOpen, setReserveOpen] = useState(false)

  const openReserve = useCallback(() => setReserveOpen(true), [])
  const closeReserve = useCallback(() => setReserveOpen(false), [])

  const value = useMemo(
    () => ({ paintId, setPaintId, reserveOpen, openReserve, closeReserve }),
    [paintId, reserveOpen, openReserve, closeReserve],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) throw new Error('useApp must be used inside AppProvider')
  return context
}
