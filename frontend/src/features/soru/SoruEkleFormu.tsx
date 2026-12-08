import { useState, type FormEvent } from 'react'
import { soruEkle } from './soruApi'
import { SECENEK_RENKLERI } from './tipler'

interface Props {
  quizId: string
  varsayilanSure: number
  onEklendi: () => void // soru eklenince detay sayfasi listeyi yeniler
}

const SECENEK_SAYISI = 4

export default function SoruEkleFormu({ quizId, varsayilanSure, onEklendi }: Props) {
  const [metin, setMetin] = useState('')
  const [sureSaniye, setSureSaniye] = useState(varsayilanSure)
  const [puan, setPuan] = useState(100)
  const [secenekler, setSecenekler] = useState<string[]>(Array(SECENEK_SAYISI).fill(''))
  const [dogruIndex, setDogruIndex] = useState(0) // radio ile secilen dogru sik
  const [hata, setHata] = useState<string | null>(null)
  const [basari, setBasari] = useState<string | null>(null)

  function secenekDegistir(index: number, deger: string) {
    const yeni = [...secenekler]
    yeni[index] = deger
    setSecenekler(yeni)
  }

  async function kaydet(e: FormEvent) {
    e.preventDefault()
    setHata(null)
    setBasari(null)

    // Bos birakilan siklari gonderme (2 veya 3 sikli soru da olabilir)
    const gonderilecek = secenekler
      .map((s, i) => ({ metin: s.trim(), dogruMu: i === dogruIndex }))
      .filter((s) => s.metin !== '')

    try {
      await soruEkle(quizId, { metin, sureSaniye, puan, secenekler: gonderilecek })
      setBasari('Soru eklendi.')
      setMetin('')
      setSecenekler(Array(SECENEK_SAYISI).fill(''))
      setDogruIndex(0)
      onEklendi()
    } catch (err) {
      // Backend'in mesaji gosterilir (or: "Tam olarak 1 doğru seçenek işaretlenmelidir.")
      setHata(err instanceof Error ? err.message : 'Soru eklenemedi.')
    }
  }

  return (
    <form onSubmit={kaydet} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
      <h2 className="text-xl font-bold text-slate-800">➕ Soru Ekle (Çoktan Seçmeli)</h2>

      <label className="block">
        <span className="text-sm font-semibold text-slate-700">Soru metni *</span>
        <textarea
          required
          value={metin}
          onChange={(e) => setMetin(e.target.value)}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </label>

      <div className="grid grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Süre (sn)</span>
          <input
            type="number"
            min={5}
            max={300}
            value={sureSaniye}
            onChange={(e) => setSureSaniye(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Puan</span>
          <input
            type="number"
            min={1}
            max={1000}
            value={puan}
            onChange={(e) => setPuan(Number(e.target.value))}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
          />
        </label>
      </div>

      <div className="space-y-2">
        <span className="text-sm font-semibold text-slate-700">Seçenekler (doğru olanı işaretleyin)</span>
        {secenekler.map((secenek, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="radio"
              name="dogru"
              checked={dogruIndex === i}
              onChange={() => setDogruIndex(i)}
              className="w-4 h-4"
            />
            <span className={`w-3 h-8 rounded ${SECENEK_RENKLERI[i]}`} />
            <input
              placeholder={`${i + 1}. seçenek${i >= 2 ? ' (isteğe bağlı)' : ''}`}
              value={secenek}
              onChange={(e) => secenekDegistir(i, e.target.value)}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
        ))}
      </div>

      {hata && <p className="rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">{hata}</p>}
      {basari && <p className="rounded-lg bg-green-50 text-green-700 px-3 py-2 text-sm">{basari}</p>}

      <div className="flex justify-end">
        <button type="submit" className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">
          Soruyu Kaydet
        </button>
      </div>
    </form>
  )
}
