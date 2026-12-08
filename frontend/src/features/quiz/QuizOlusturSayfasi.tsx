import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { quizOlustur } from './quizApi'
import type { QuizEkleIstegi } from './tipler'
import { oturumuGetir } from '../../shared/oturum'

export default function QuizOlusturSayfasi() {
  const navigate = useNavigate()
  const [form, setForm] = useState<QuizEkleIstegi>({
    kullaniciId: oturumuGetir()!.kullaniciId,
    baslik: '',
    aciklama: '',
    varsayilanPuanlamaTuru: 'Statik',
    varsayilanSureSaniye: 20,
  })
  const [hata, setHata] = useState<string | null>(null)

  async function handleKaydet(e: FormEvent) {
    e.preventDefault()
    setHata(null)
    try {
      const quiz = await quizOlustur(form)
      navigate(`/quizler/${quiz.id}`)
    } catch (err) {
      setHata(err instanceof Error ? err.message : 'Quiz oluşturulamadı.')
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <h1 className="text-3xl font-extrabold text-slate-800">Yeni Quiz Oluştur</h1>

      {hata && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
          {hata}
        </div>
      )}

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <form onSubmit={handleKaydet} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Başlık *</label>
            <input
              type="text"
              required
              value={form.baslik}
              onChange={(e) => setForm({ ...form, baslik: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Açıklama</label>
            <input
              type="text"
              value={form.aciklama}
              onChange={(e) => setForm({ ...form, aciklama: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Puanlama Türü</label>
            <select
              value={form.varsayilanPuanlamaTuru}
              onChange={(e) => setForm({ ...form, varsayilanPuanlamaTuru: e.target.value as QuizEkleIstegi['varsayilanPuanlamaTuru'] })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="Statik">Statik</option>
              <option value="HizaBagli">Hıza Bağlı</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Varsayılan Süre (sn)</label>
            <input
              type="number"
              value={form.varsayilanSureSaniye}
              onChange={(e) => setForm({ ...form, varsayilanSureSaniye: Number(e.target.value) })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2 flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm"
            >
              Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
