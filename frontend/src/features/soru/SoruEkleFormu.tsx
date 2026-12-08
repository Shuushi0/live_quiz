import { useState, type FormEvent } from 'react'
import { soruEkle } from './soruApi'

interface Props {
  quizId: string
  onEklendi: () => void
}

const BOS_SECENEKLER = ['', '', '', '']

export default function SoruEkleFormu({ quizId, onEklendi }: Props) {
  const [metin, setMetin] = useState('')
  const [sureSaniye, setSureSaniye] = useState(20)
  const [puan, setPuan] = useState(100)
  const [secenekler, setSecenekler] = useState<string[]>(BOS_SECENEKLER)
  const [dogruIndex, setDogruIndex] = useState(0)
  const [hata, setHata] = useState<string | null>(null)
  const [basari, setBasari] = useState<string | null>(null)

  async function handleEkle(e: FormEvent) {
    e.preventDefault()
    setHata(null)
    setBasari(null)

    // bos birakilan secenekler gonderilmiyor
    const gonderilecek = secenekler
      .map((s, i) => ({ metin: s.trim(), dogruMu: i === dogruIndex }))
      .filter((s) => s.metin !== '')

    try {
      await soruEkle(quizId, { metin, sureSaniye, puan, secenekler: gonderilecek })
      setBasari('Soru başarıyla eklendi!')
      setMetin('')
      setSecenekler(BOS_SECENEKLER)
      setDogruIndex(0)
      onEklendi()
    } catch (err) {
      setHata(err instanceof Error ? err.message : 'Ekleme başarısız.')
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Soru Ekle</h2>

      {basari && (
        <div className="mb-4 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium">
          {basari}
        </div>
      )}
      {hata && (
        <div className="mb-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
          {hata}
        </div>
      )}

      <form onSubmit={handleEkle} className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Soru Metni *</label>
          <input
            type="text"
            required
            value={metin}
            onChange={(e) => setMetin(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Süre (sn)</label>
            <input
              type="number"
              value={sureSaniye}
              onChange={(e) => setSureSaniye(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Puan</label>
            <input
              type="number"
              value={puan}
              onChange={(e) => setPuan(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">Seçenekler (doğru olanı işaretleyin)</label>
          <div className="space-y-2">
            {secenekler.map((secenek, i) => (
              <div key={i} className="flex items-center space-x-2">
                <input
                  type="radio"
                  name="dogru"
                  checked={dogruIndex === i}
                  onChange={() => setDogruIndex(i)}
                />
                <input
                  type="text"
                  placeholder={`${i + 1}. seçenek`}
                  value={secenek}
                  onChange={(e) => {
                    const yeni = [...secenekler]
                    yeni[i] = e.target.value
                    setSecenekler(yeni)
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm"
          >
            Kaydet
          </button>
        </div>
      </form>
    </div>
  )
}
