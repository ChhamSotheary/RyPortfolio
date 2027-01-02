import { createContext, useContext } from 'react'

export const BackgroundContext = createContext({ x: 0, y: 0 })

export function useBackgroundPointer() {
  return useContext(BackgroundContext)
}