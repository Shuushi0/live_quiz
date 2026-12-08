import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { oturumuGetir } from './oturum'

// Giris yapilmadiysa /giris sayfasina yonlendirir
export default function KorumaliSayfa({ children }: { children: ReactNode }) {
  if (!oturumuGetir()) {
    return <Navigate to="/giris" replace />
  }
  return children
}
