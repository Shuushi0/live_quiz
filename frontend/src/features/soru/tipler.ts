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

