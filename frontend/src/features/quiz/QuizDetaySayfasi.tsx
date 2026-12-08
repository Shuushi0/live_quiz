import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { quizDetayGetir } from './quizApi'
import type { QuizDetay } from './tipler'
import SoruEkleFormu from '../soru/SoruEkleFormu'

export default function QuizDetaySayfasi() {
  const { quizId } = useParams()
  const [detay, setDetay] = useState<QuizDetay | null>(null)
  const [hata, setHata] = useState<string | null>(null)
  // soru eklenince artiyor, useEffect listeyi tekrar cekiyor
  const [yenile, setYenile] = useState(0)

  useEffect(() => {
    quizDetayGetir(quizId!)
      .then(setDetay)
      .catch((err) => setHata(err instanceof Error ? err.message : 'Quiz yüklenemedi.'))
  }, [quizId, yenile])

  if (hata) {
    return (
      <div className="max-w-5xl mx-auto p-6">
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
          {hata}
        </div>
      </div>
    )
  }

  if (!detay) {
    return <div className="p-8 text-center text-slate-500 font-medium">Yükleniyor...</div>
  }

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-800">{detay.baslik}</h1>
        <p className="text-slate-600 mt-1">{detay.aciklama}</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">Sorular ({detay.sorular.length})</h2>
        </div>

        {detay.sorular.length === 0 ? (
          <div className="p-8 text-center text-slate-400">Henüz eklenmiş bir soru yok.</div>
        ) : (
          <div className="divide-y divide-slate-100">
            {detay.sorular.map((soru) => (
              <div key={soru.id} className="p-5">
                <p className="font-semibold text-slate-800">
                  {soru.sira}. {soru.metin}
                </p>
                <p className="text-xs text-slate-400">
                  {soru.sureSaniye} sn · {soru.puan} puan
                </p>
                <ul className="mt-2 space-y-1 text-sm">
                  {soru.secenekler.map((secenek) => (
                    <li key={secenek.id} className={secenek.dogruMu ? 'text-emerald-700 font-semibold' : 'text-slate-600'}>
                      {secenek.sira}) {secenek.metin}
                      {secenek.dogruMu && (
                        <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                          Doğru
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      <SoruEkleFormu quizId={detay.id} onEklendi={() => setYenile(yenile + 1)} />
    </div>
  )
}
