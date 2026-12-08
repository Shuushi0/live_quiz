import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { quizDetayGetir } from './quizApi'
import type { QuizDetay } from './tipler'
import SoruEkleFormu from '../soru/SoruEkleFormu'
import { SECENEK_RENKLERI } from '../soru/tipler'

export default function QuizDetaySayfasi() {
  // Adresteki :quizId kismi (/quizler/abc-123 -> "abc-123")
  const { quizId } = useParams()

  const [detay, setDetay] = useState<QuizDetay | null>(null)
  const [hata, setHata] = useState<string | null>(null)
  // Soru eklenince 1 artirilir; useEffect bunu gorup quizi tekrar getirir
  const [yenile, setYenile] = useState(0)

  // Quizi sorulariyla birlikte getir (sayfa acilinca ve soru eklenince)
  useEffect(() => {
    quizDetayGetir(quizId!)
      .then(setDetay)
      .catch((err) => setHata(err instanceof Error ? err.message : 'Quiz yüklenemedi.'))
  }, [quizId, yenile])

  if (hata) {
    return (
      <div className="max-w-3xl mx-auto p-6 space-y-4">
        <p className="p-4 rounded-xl bg-rose-50 text-rose-800">{hata}</p>
        <Link to="/quizler" className="text-indigo-600 font-semibold hover:underline">← Quizlerime dön</Link>
      </div>
    )
  }

  if (!detay) {
    return <p className="max-w-3xl mx-auto p-6 text-slate-500">Yükleniyor...</p>
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <div>
        <Link to="/quizler" className="text-sm text-indigo-600 font-semibold hover:underline">← Quizlerim</Link>
        <h1 className="text-3xl font-extrabold text-slate-800 mt-2">{detay.baslik}</h1>
        {detay.aciklama && <p className="text-slate-600 mt-1">{detay.aciklama}</p>}
        <p className="text-xs text-slate-500 mt-2">
          {detay.sorular.length} soru · Puanlama: {detay.varsayilanPuanlamaTuru === 'Statik' ? 'Statik' : 'Hıza bağlı'} ·
          Varsayılan süre: {detay.varsayilanSureSaniye} sn
        </p>
      </div>

      {/* SORULAR (backend Sira'ya gore sirali gonderiyor) */}
      {detay.sorular.length === 0 ? (
        <p className="p-6 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-500">
          Bu quizde henüz soru yok. Aşağıdan ilk soruyu ekleyin.
        </p>
      ) : (
        <ol className="space-y-4">
          {detay.sorular.map((soru) => (
            <li key={soru.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <h2 className="font-bold text-slate-800">
                  {soru.sira}. {soru.metin}
                </h2>
                <span className="shrink-0 text-xs text-slate-500">
                  {soru.sureSaniye} sn · {soru.puan} puan
                </span>
              </div>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {soru.secenekler.map((secenek, i) => (
                  <div
                    key={secenek.id}
                    className={`px-3 py-2 rounded-lg text-white text-sm font-semibold ${SECENEK_RENKLERI[i]} ${
                      secenek.dogruMu ? 'ring-4 ring-offset-1 ring-emerald-300' : 'opacity-60'
                    }`}
                  >
                    {secenek.dogruMu ? '✓ ' : ''}
                    {secenek.metin}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      )}

      <SoruEkleFormu quizId={detay.id} varsayilanSure={detay.varsayilanSureSaniye} onEklendi={() => setYenile(yenile + 1)} />
    </div>
  )
}
