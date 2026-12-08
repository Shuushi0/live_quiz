export interface SecenekItem {
  id: string
  metin: string | null
  sira: number
  dogruMu: boolean
}

export interface SoruItem {
  id: string
  metin: string
  soruTuru: 'CoktanSecmeli' | 'DogruYanlis' | 'Klasik'
  sira: number
  sureSaniye: number
  puan: number
  secenekler: SecenekItem[]
}

export interface SecenekEkleIstegi {
  metin: string
  dogruMu: boolean
}

export interface SoruEkleIstegi {
  metin: string
  sureSaniye: number
  puan: number
  secenekler: SecenekEkleIstegi[]
}

// Kahoot gibi her sik kendi renginde (1: kirmizi, 2: mavi, 3: sari, 4: yesil)
export const SECENEK_RENKLERI = ['bg-red-500', 'bg-blue-500', 'bg-amber-500', 'bg-green-600']
