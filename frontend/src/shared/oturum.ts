/**
 * Giris yapan kullanicinin bilgisi tarayicida (localStorage) tutulur.
 * Token (JWT) sistemi henuz yok; sadece Id ve ad-soyad saklaniyor.
 */
export interface OturumKullanici {
  kullaniciId: string
  adSoyad: string
}

const ANAHTAR = 'kullanici'

export function oturumuKaydet(kullanici: OturumKullanici) {
  localStorage.setItem(ANAHTAR, JSON.stringify(kullanici))
}

export function oturumuGetir(): OturumKullanici | null {
  const metin = localStorage.getItem(ANAHTAR)
  return metin ? JSON.parse(metin) : null
}

export function oturumuKapat() {
  localStorage.removeItem(ANAHTAR)
}
