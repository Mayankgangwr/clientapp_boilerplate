// src/hooks/useAuth.ts
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'

export const useAuth = () => {
  return useSelector((state: RootState) => state.auth)
}

export default useAuth
