using live_quiz.Common;

namespace live_quiz.Features.Soru;

/// <summary>Quizdeki bir soru. Alanlar semadaki Soru tablosuyla ayni.</summary>
public class Soru : TemelEntity
{
    public Guid QuizId { get; set; }
    public SoruTuru SoruTuru { get; set; } = SoruTuru.CoktanSecmeli;
    public string Metin { get; set; } = string.Empty;

    // Quiz icindeki sirasi (1, 2, 3...). Istemciden alinmaz, servis verir.
    public int Sira { get; set; }

    public int SureSaniye { get; set; }
    public int Puan { get; set; }

    // Klasik soru ve yapay zeka alanlari sonraki haftalarda kullanilacak
    public string? KlasikCevap { get; set; }
    public bool YapayZekaIleMi { get; set; }
    public Guid? KaynakBelgeId { get; set; }

    public DateTime? SilinmeTarihi { get; set; }

    // Soru 1 - N Secenek
    public List<Secenek> Secenekler { get; set; } = new();
}
