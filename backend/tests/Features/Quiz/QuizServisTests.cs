using live_quiz.Features.Kullanici;
using live_quiz.Features.Quiz;
using live_quiz.Features.Quiz.Dtos;
using Moq;
// Test namespace'inde de "Quiz" ve "Soru" klasoru oldugu icin sinif adlarina takma ad veriyoruz
using QuizEntity = live_quiz.Features.Quiz.Quiz;
using SoruEntity = live_quiz.Features.Soru.Soru;

namespace live_quiz.Tests.Features.Quiz;

/// <summary>QuizServis birim testleri. Repository'ler Moq ile taklit edilir (DB gerekmez).</summary>
public class QuizServisTests
{
    private readonly Mock<IQuizRepository> _repo = new();
    private readonly Mock<IKullaniciRepository> _kullaniciRepo = new();
    private readonly QuizServis _servis;

    public QuizServisTests()
    {
        _servis = new QuizServis(_repo.Object, _kullaniciRepo.Object);
    }

    private static QuizEkleDto GecerliDto(Guid kullaniciId) => new()
    {
        KullaniciId = kullaniciId,
        Baslik = "  Matematik Quizi ",
        Aciklama = "1. ünite",
        VarsayilanPuanlamaTuru = PuanlamaTuru.HizaBagli,
        VarsayilanSureSaniye = 30
    };

    [Fact]
    public async Task Ekle_KullaniciVar_QuizKaydedilirVeDtoDoner()
    {
        // Arrange
        var kullaniciId = Guid.NewGuid();
        QuizEntity? kaydedilen = null;
        _kullaniciRepo.Setup(r => r.VarMiAsync(kullaniciId)).ReturnsAsync(true);
        _repo.Setup(r => r.EkleAsync(It.IsAny<QuizEntity>()))
             .Callback<QuizEntity>(q => kaydedilen = q)
             .Returns(Task.CompletedTask);

        // Act
        var sonuc = await _servis.EkleAsync(GecerliDto(kullaniciId));

        // Assert
        Assert.NotNull(sonuc);
        Assert.Equal("Matematik Quizi", sonuc!.Baslik);          // trim yapildi
        Assert.Equal(0, sonuc.SoruSayisi);
        Assert.NotNull(kaydedilen);
        Assert.Equal(kullaniciId, kaydedilen!.KullaniciId);
        Assert.Equal(PuanlamaTuru.HizaBagli, kaydedilen.VarsayilanPuanlamaTuru);
        _repo.Verify(r => r.EkleAsync(It.IsAny<QuizEntity>()), Times.Once);
    }

    [Fact]
    public async Task Ekle_KullaniciYok_NullDonerVeKaydetmez()
    {
        // Arrange
        _kullaniciRepo.Setup(r => r.VarMiAsync(It.IsAny<Guid>())).ReturnsAsync(false);

        // Act
        var sonuc = await _servis.EkleAsync(GecerliDto(Guid.NewGuid()));

        // Assert
        Assert.Null(sonuc);
        _repo.Verify(r => r.EkleAsync(It.IsAny<QuizEntity>()), Times.Never);
    }

    [Fact]
    public async Task Listele_SadeceIlgiliKullanicininQuizleriniDoner()
    {
        // Arrange: veritabaninda iki farkli kullanicinin quizleri var gibi davran
        var ayse = Guid.NewGuid();
        var mehmet = Guid.NewGuid();
        _repo.Setup(r => r.KullaniciyaGoreListeleAsync(ayse)).ReturnsAsync(new List<QuizEntity>
        {
            new() { KullaniciId = ayse, Baslik = "Ayşe'nin quizi",
                    Sorular = new List<SoruEntity> { new(), new() } }
        });
        _repo.Setup(r => r.KullaniciyaGoreListeleAsync(mehmet)).ReturnsAsync(new List<QuizEntity>
        {
            new() { KullaniciId = mehmet, Baslik = "Mehmet'in quizi" }
        });

        // Act
        var sonuc = await _servis.ListeleAsync(ayse);

        // Assert
        Assert.Single(sonuc);
        Assert.Equal("Ayşe'nin quizi", sonuc[0].Baslik);
        Assert.Equal(2, sonuc[0].SoruSayisi);
        _repo.Verify(r => r.KullaniciyaGoreListeleAsync(ayse), Times.Once);
        _repo.Verify(r => r.KullaniciyaGoreListeleAsync(mehmet), Times.Never);
    }

    [Fact]
    public async Task DetayGetir_SorulariSiraylaDoner()
    {
        // Arrange: sorular karisik sirada gelsin
        var quiz = new QuizEntity
        {
            Baslik = "Fizik",
            Sorular = new List<SoruEntity>
            {
                new() { Metin = "İkinci", Sira = 2 },
                new() { Metin = "Birinci", Sira = 1 }
            }
        };
        _repo.Setup(r => r.SorularlaGetirAsync(quiz.Id)).ReturnsAsync(quiz);

        // Act
        var detay = await _servis.DetayGetirAsync(quiz.Id);

        // Assert
        Assert.NotNull(detay);
        Assert.Equal(new[] { "Birinci", "İkinci" }, detay!.Sorular.Select(s => s.Metin));
    }

    [Fact]
    public async Task DetayGetir_QuizYok_NullDoner()
    {
        _repo.Setup(r => r.SorularlaGetirAsync(It.IsAny<Guid>())).ReturnsAsync((QuizEntity?)null);

        var detay = await _servis.DetayGetirAsync(Guid.NewGuid());

        Assert.Null(detay);
    }
}
