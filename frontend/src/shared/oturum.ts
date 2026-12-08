// Giris yapan kullanici localStorage'da tutuluyor (token henuz yok)
export interface OturumKullanici {
  kullaniciId: string
  adSoyad: string
}

export function oturumuKaydet(kullanici: OturumKullanici) {
  localStorage.setItem('kullanici', JSON.stringify(kullanici))
}

export function oturumuGetir(): OturumKullanici | null {
  const metin = localStorage.getItem('kullanici')
  return metin ? JSON.parse(metin) : null
}

export function oturumuKapat() {
  localStorage.removeItem('kullanici')
}
