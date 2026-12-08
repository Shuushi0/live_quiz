import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { quizleriListele } from './quizApi'
import type { QuizItem } from './tipler'
import { oturumuGetir } from '../../shared/oturum'

export default function QuizListeSayfasi() {
  const kullaniciId = oturumuGetir()!.kullaniciId
  const [liste, setListe] = useState<QuizItem[]>([])
  const [yukleniyor, setYukleniyor] = useState(true)
  const [hata, setHata] = useState<string | null>(null)

  useEffect(() => {
    quizleriListele(kullaniciId)
      .then(setListe)
      .catch((err) => setHata(err instanceof Error ? err.message : 'Quizler yüklenemedi.'))
      .finally(() => setYukleniyor(false))
  }, [kullaniciId])

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-slate-800">Quizlerim</h1>
        <Link
          to="/quizler/yeni"
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-sm"
        >
          Yeni Quiz Oluştur
        </Link>
      </div>

      {hata && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium">
          {hata}
        </div>
      )}

      {yukleniyor ? (
        <div className="p-8 text-center text-slate-500 font-medium">Yükleniyor...</div>
      ) : liste.length === 0 ? (
        <div className="p-8 text-center text-slate-400">Henüz oluşturulmuş bir quiz yok.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {liste.map((quiz) => (
            <Link
              key={quiz.id}
              to={`/quizler/${quiz.id}`}
              className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:bg-slate-50"
            >
              <h2 className="font-bold text-slate-800">{quiz.baslik}</h2>
              <p className="text-sm text-slate-600 mt-1">{quiz.aciklama || '-'}</p>
              <p className="text-xs text-slate-400 mt-3">
                {quiz.soruSayisi} soru · {new Date(quiz.olusturulmaTarihi).toLocaleDateString('tr-TR')}
              </p>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
