namespace live_quiz.Features.Soru.Dtos;

/// <summary>
/// Soru ekleme sonucu. Controller bunu HTTP cevabina cevirir:
/// QuizYok -> 404, Basarili degil -> 400, Basarili -> 201.
/// </summary>
public record SoruSonucu(bool Basarili, string Mesaj, SoruDto? Soru = null, bool QuizYok = false)
{
    public static SoruSonucu Tamam(SoruDto soru) => new(true, "Soru eklendi", soru);
    public static SoruSonucu Hata(string mesaj) => new(false, mesaj);
    public static SoruSonucu QuizBulunamadi() => new(false, "Quiz bulunamadı.", QuizYok: true);
}
