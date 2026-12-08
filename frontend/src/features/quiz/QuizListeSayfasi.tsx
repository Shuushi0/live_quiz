import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { quizleriListele } from './quizApi'
import type { QuizItem } from './tipler'
import { oturumuGetir } from '../../shared/oturum'

export default function QuizListeSayfasi() {
  // KorumaliSayfa icinde oldugumuz icin kullanici kesin var
  const kullaniciId = oturumuGetir()!.kullaniciId

  const [quizler, setQuizler] = useState<QuizItem[]>([])
  const [yukleniyor, setYukleniyor] = useState(true)
  const [hata, setHata] = useState<string | null>(null)

  // Sayfa acilinca kullanicinin quizlerini getir
  useEffect(() => {
    quizleriListele(kullaniciId)
      .then(setQuizler)
      .catch((err) => setHata(err instanceof Error ? err.message : 'Quizler yüklenemedi.'))
      .finally(() => setYukleniyor(false))
  }, [kullaniciId])

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-slate-800">Quizlerim</h1>
        <Link
          to="/quizler/yeni"
          className="px-4 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700"
        >
          + Yeni Quiz Oluştur
        </Link>
      </div>

      {hata && <p className="p-4 rounded-xl bg-rose-50 text-rose-800 text-sm">{hata}</p>}

      {yukleniyor ? (
        <p className="text-slate-500">Yükleniyor...</p>
      ) : quizler.length === 0 ? (
        <div className="p-10 text-center bg-white rounded-2xl border border-dashed border-slate-300 text-slate-500">
          Henüz bir quiz oluşturmadınız. "Yeni Quiz Oluştur" ile başlayın.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quizler.map((quiz) => (
            <Link
              key={quiz.id}
              to={`/quizler/${quiz.id}`}
              className="block bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-indigo-400 hover:shadow-md transition"
            >
              <h2 className="text-lg font-bold text-slate-800">{quiz.baslik}</h2>
              <p className="text-sm text-slate-500 mt-1 min-h-5">{quiz.aciklama || '-'}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                <span className="px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-semibold">
                  {quiz.soruSayisi} soru
                </span>
                <span>{new Date(quiz.olusturulmaTarihi).toLocaleDateString('tr-TR')}</span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
