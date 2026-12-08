import { createBrowserRouter, Navigate } from 'react-router-dom'
import RootLayout from './RootLayout'
import KayitSayfasi from '../features/kullanici/KayitSayfasi'
import GirisSayfasi from '../features/kullanici/GirisSayfasi'
import OrnekTabloSayfasi from '../features/ornekTablo/OrnekTabloSayfasi'
import QuizListeSayfasi from '../features/quiz/QuizListeSayfasi'
import QuizOlusturSayfasi from '../features/quiz/QuizOlusturSayfasi'
import QuizDetaySayfasi from '../features/quiz/QuizDetaySayfasi'
import KorumaliSayfa from '../shared/KorumaliSayfa'

/**
 * Tüm sayfa yönlendirmeleri burada tanımlanır.
 * Yeni sayfa eklerken:
 * 1. features/<ozellik>/ altına sayfanızı yazın.
 * 2. Aşağıdaki children listesine sadece bir satır ekleyin.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // Giris yapilmamissa KorumaliSayfa zaten /giris'e yollar
      { index: true, element: <Navigate to="/quizler" replace /> },
      { path: 'giris', element: <GirisSayfasi /> },
      { path: 'kayit', element: <KayitSayfasi /> },
      { path: 'ornek-tablo', element: <OrnekTabloSayfasi /> },

      // Quiz sayfalari: sadece giris yapan kullanici gorebilir
      { path: 'quizler', element: <KorumaliSayfa><QuizListeSayfasi /></KorumaliSayfa> },
      { path: 'quizler/yeni', element: <KorumaliSayfa><QuizOlusturSayfasi /></KorumaliSayfa> },
      { path: 'quizler/:quizId', element: <KorumaliSayfa><QuizDetaySayfasi /></KorumaliSayfa> },
    ],
  },
])
