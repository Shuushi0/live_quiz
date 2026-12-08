using live_quiz.Common;

namespace live_quiz.Features.Soru;

/// <summary>Coktan secmeli sorunun bir sikki.</summary>
public class Secenek : TemelEntity
{
    public Guid SoruId { get; set; }

    // Semada bos olabilir (sadece gorselli sik); bu hafta DTO'da zorunlu
    public string? Metin { get; set; }

    // Dosya tablosu gelince FK olacak, simdilik bos
    public Guid? GorselId { get; set; }

    public int Sira { get; set; }
    public bool DogruMu { get; set; }
}
