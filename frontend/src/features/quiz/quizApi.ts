import { apiIstegi } from '../../shared/api/istemci'
import type { QuizDetay, QuizEkleIstegi, QuizItem } from './tipler'

export function quizleriListele(kullaniciId: string): Promise<QuizItem[]> {
  return apiIstegi<QuizItem[]>(`/api/quizler?kullaniciId=${kullaniciId}`)
}

export function quizOlustur(istek: QuizEkleIstegi): Promise<QuizItem> {
  return apiIstegi<QuizItem>('/api/quizler', {
    method: 'POST',
    body: JSON.stringify(istek),
  })
}

export function quizDetayGetir(quizId: string): Promise<QuizDetay> {
  return apiIstegi<QuizDetay>(`/api/quizler/${quizId}`)
}
