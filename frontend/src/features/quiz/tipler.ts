import type { SoruItem } from '../soru/tipler'

export type PuanlamaTuru = 'Statik' | 'HizaBagli'

// Quizlerim ekranindaki her kart
export interface QuizItem {
  id: string
  baslik: string
  aciklama: string | null
  varsayilanPuanlamaTuru: PuanlamaTuru
  varsayilanSureSaniye: number
  soruSayisi: number
  olusturulmaTarihi: string
}

export interface QuizEkleIstegi {
  kullaniciId: string
  baslik: string
  aciklama: string
  varsayilanPuanlamaTuru: PuanlamaTuru
  varsayilanSureSaniye: number
}

// Quiz detay ekrani: quiz bilgisi + sorular
export interface QuizDetay {
  id: string
  baslik: string
  aciklama: string | null
  varsayilanPuanlamaTuru: PuanlamaTuru
  varsayilanSureSaniye: number
  olusturulmaTarihi: string
  sorular: SoruItem[]
}
