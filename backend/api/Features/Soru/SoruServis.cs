using live_quiz.Features.Quiz;
using live_quiz.Features.Soru.Dtos;

namespace live_quiz.Features.Soru;

/// <summary>Coktan secmeli soru kurallari burada.</summary>
public class SoruServis(
    ISoruRepository repository,
    IQuizRepository quizRepository) : ISoruServis
{
    private const int EnAzSecenek = 2;
    private const int EnFazlaSecenek = 4;

    public async Task<SoruSonucu> EkleAsync(Guid quizId, SoruEkleDto dto)
    {
        // 1) Quiz var olmali
        if (!await quizRepository.VarMiAsync(quizId))
            return SoruSonucu.QuizBulunamadi();

        // 2) Secenek sayisi 2-4 arasi olmali
        if (dto.Secenekler.Count < EnAzSecenek || dto.Secenekler.Count > EnFazlaSecenek)
            return SoruSonucu.Hata($"Seçenek sayısı {EnAzSecenek} ile {EnFazlaSecenek} arasında olmalıdır.");

        // 3) Tam olarak 1 secenek dogru olmali
        if (dto.Secenekler.Count(s => s.DogruMu) != 1)
            return SoruSonucu.Hata("Tam olarak 1 doğru seçenek işaretlenmelidir.");

        // 4) Sira istemciden alinmaz: en buyuk sira + 1
        var sira = await repository.EnBuyukSiraAsync(quizId) + 1;

        var soru = new Soru
        {
            QuizId = quizId,
            SoruTuru = SoruTuru.CoktanSecmeli,   // bu endpoint hep coktan secmeli
            Metin = dto.Metin.Trim(),
            Sira = sira,
            SureSaniye = dto.SureSaniye,
            Puan = dto.Puan,
            // Seceneklerin sirasi listedeki yerine gore: 1, 2, 3, 4
            Secenekler = dto.Secenekler
                .Select((s, index) => new Secenek
                {
                    Metin = s.Metin.Trim(),
                    DogruMu = s.DogruMu,
                    Sira = index + 1
                })
                .ToList()
        };

        // 5) Soru ve secenekleri tek seferde kaydet
        await repository.EkleAsync(soru);
        return SoruSonucu.Tamam(ToDto(soru));
    }

    public async Task<List<SoruDto>?> ListeleAsync(Guid quizId)
    {
        if (!await quizRepository.VarMiAsync(quizId))
            return null;

        var sorular = await repository.QuizeGoreListeleAsync(quizId);
        return sorular.Select(ToDto).ToList();
    }

    // Quiz detayinda da kullaniliyor, o yuzden public
    public static SoruDto ToDto(Soru s) => new(
        s.Id,
        s.Metin,
        s.SoruTuru,
        s.Sira,
        s.SureSaniye,
        s.Puan,
        s.Secenekler
            .OrderBy(c => c.Sira)
            .Select(c => new SecenekDto(c.Id, c.Metin, c.Sira, c.DogruMu))
            .ToList()
    );
}
