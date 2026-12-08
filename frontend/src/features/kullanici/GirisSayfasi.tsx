import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { girisYap } from './kullaniciApi'
import type { GirisIstegi } from './tipler'
import { oturumuKaydet } from '../../shared/oturum'

const BOS_FORM: GirisIstegi = { email: '', sifre: '' }

const ALANLAR: { ad: keyof GirisIstegi; etiket: string; tip: string }[] = [
  { ad: 'email', etiket: 'E-posta', tip: 'email' },
  { ad: 'sifre', etiket: 'Sifre', tip: 'password' },
]

export default function GirisSayfasi() {
  const navigate = useNavigate()
  const [form, setForm] = useState<GirisIstegi>(BOS_FORM)
  const [yukleniyor, setYukleniyor] = useState(false)
  const [hata, setHata] = useState<string | null>(null)

  async function gonder(e: FormEvent) {
    e.preventDefault()
    setYukleniyor(true)
    setHata(null)
    try {
      const sonuc = await girisYap(form)
      oturumuKaydet({ kullaniciId: sonuc.kullaniciId!, adSoyad: sonuc.adSoyad! })
      navigate('/quizler')
    } catch (err) {
      setHata(err instanceof Error ? err.message : 'Giris sirasinda hata olustu')
    } finally {
      setYukleniyor(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <form
        onSubmit={gonder}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-4"
      >
        <h1 className="text-2xl font-bold text-slate-800">Live Quiz - Giris Yap</h1>

        {ALANLAR.map(({ ad, etiket, tip }) => (
          <label key={ad} className="block">
            <span className="text-sm font-medium text-slate-700">{etiket}</span>
            <input
              type={tip}
              required
              value={form[ad]}
              onChange={(e) => setForm({ ...form, [ad]: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </label>
        ))}

        {hata && (
          <p role="alert" className="rounded-lg bg-red-50 text-red-700 px-3 py-2 text-sm">
            {hata}
          </p>
        )}

        <button
          type="submit"
          disabled={yukleniyor}
          className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {yukleniyor ? 'Giris yapiliyor...' : 'Giris Yap'}
        </button>

        <p className="text-center text-sm text-slate-600">
          Hesabınız yok mu?{' '}
          <Link to="/kayit" className="font-semibold text-indigo-600 hover:underline">
            Kayıt Olun
          </Link>
        </p>
      </form>
    </main>
  )
}
