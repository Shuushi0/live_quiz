using live_quiz.Common;

namespace live_quiz.Features.Quiz;

/// <summary>
/// Kullanicinin hazirladigi quiz. Alanlar docs/veritabani-semasi.md'deki Quiz tablosuyla ayni.
/// TemelEntity'den Id, OlusturulmaTarihi, GuncellenmeTarihi gelir.
/// </summary>
public class Quiz : TemelEntity
{
    public Guid KullaniciId { get; set; }
    public string Baslik { get; set; } = string.Empty;
    public string? Aciklama { get; set; }

    // Dosya tablosu sonraki haftalarda gelecek; simdilik bos ve FK yok
    public Guid? KapakGorselId { get; set; }

    public PuanlamaTuru VarsayilanPuanlamaTuru { get; set; } = PuanlamaTuru.Statik;
    public int VarsayilanSureSaniye { get; set; } = 20;

    // Doluysa quiz silinmis sayilir (soft delete)
    public DateTime? SilinmeTarihi { get; set; }

    // Quiz 1 - N Soru. "Soru.Soru" = Soru klasorundeki Soru sinifi
    // (sadece "Soru" yazinca C# onu klasor/namespace adi saniyor)
    public List<Soru.Soru> Sorular { get; set; } = new();
}
