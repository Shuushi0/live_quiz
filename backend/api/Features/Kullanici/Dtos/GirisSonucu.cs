namespace live_quiz.Features.Kullanici.Dtos;

/// <summary>Servisin giris islemi sonucu. Controller bunu HTTP cevabina cevirir.</summary>
public record GirisSonucu(bool Basarili, string Mesaj, Guid? KullaniciId = null, string? AdSoyad = null)
{
    public static GirisSonucu Tamam(Guid id, string adSoyad)
        => new(true, "Giriş başarılı", id, adSoyad);

    // Guvenlik: e-posta mi yanlis sifre mi, ayirt ettirmiyoruz
    public static GirisSonucu Basarisiz()
        => new(false, "E-posta veya şifre hatalı");
}
