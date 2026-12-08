import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { quizOlustur } from './quizApi'
import type { PuanlamaTuru } from './tipler'
import { oturumuGetir } from '../../shared/oturum'

export default function QuizOlusturSayfasi() {
  const navigate = useNavigate()

  const [baslik, setBaslik] = useState('')
  const [aciklama, setAciklama] = useState('')
  const [puanlamaTuru, setPuanlamaTuru] = useState<PuanlamaTuru>('Statik')
  const [sureSaniye, setSureSaniye] = useState(20)
  const [hata, setHata] = useState<string | null>(null)

  async function kaydet(e: FormEvent) {
    e.preventDefault()
    setHata(null)
    try {
      const quiz = await quizOlustur({
        kullaniciId: oturumuGetir()!.kullaniciId,
        baslik,
        aciklama,
        varsayilanPuanlamaTuru: puanlamaTuru,
        varsayilanSureSaniye: sureSaniye,
      })
      // Kaydedince yeni quizin detay sayfasina git (soru eklemek icin)
      navigate(`/quizler/${quiz.id}`)
    } catch (err) {
      setHata(err instanceof Error ? err.message : 'Quiz oluşturulamadı.')
    }
  }

  return (
    <div className="max-w-xl mx-auto p-6">
      <form onSubmit={kaydet} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
        <h1 className="text-2xl font-bold text-slate-800">Yeni Quiz Oluştur</h1>

        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Başlık *</span>
          <input
            required
            maxLength={200}
            value={baslik}
            onChange={(e) => setBaslik(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-700">Açıklama</span>
          <textarea
            maxLength={1000}
            value={aciklama}
            onChange={(e) => setAciklama(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Puanlama türü</span>
            <select
              value={puanlamaTuru}
              onChange={(e) => setPuanlamaTuru(e.target.value as PuanlamaTuru)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            >
              <option value="Statik">Statik (sabit puan)</option>
              <option value="HizaBagli">Hıza bağlı</option>
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-slate-700">Varsayılan süre (sn)</span>
            <input
              type="number"
              min={5}
              max={300}
              value={sureSaniye}
              onChange={(e) => setSureSaniye(Number(e.target.value))}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2"
            />
          </label>
        </div>

        {hata && <p className="rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">{hata}</p>}

        <div className="flex justify-end gap-2">
          <Link to="/quizler" className="px-4 py-2.5 rounded-lg text-sm font-semibold text-slate-600 hover:bg-slate-100">
            Vazgeç
          </Link>
          <button type="submit" className="px-5 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700">
            Kaydet
          </button>
        </div>
      </form>
    </div>
  )
}
