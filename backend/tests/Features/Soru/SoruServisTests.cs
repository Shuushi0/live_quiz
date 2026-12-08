using live_quiz.Features.Quiz;
using live_quiz.Features.Soru;
using live_quiz.Features.Soru.Dtos;
using Moq;
// Test namespace'inde "Soru" klasoru oldugu icin sinif adina takma ad veriyoruz
using SoruEntity = live_quiz.Features.Soru.Soru;

namespace live_quiz.Tests.Features.Soru;

/// <summary>SoruServis birim testleri: coktan secmeli soru kurallari.</summary>
public class SoruServisTests
{
    private readonly Mock<ISoruRepository> _repo = new();
    private readonly Mock<IQuizRepository> _quizRepo = new();
    private readonly SoruServis _servis;
    private readonly Guid _quizId = Guid.NewGuid();

    public SoruServisTests()
    {
        _servis = new SoruServis(_repo.Object, _quizRepo.Object);
        // Varsayilan: quiz var
        _quizRepo.Setup(r => r.VarMiAsync(_quizId)).ReturnsAsync(true);
    }

    // Istenen sayida secenekli soru; dogruIndexler'deki secenekler dogru isaretlenir
    private static SoruEkleDto SoruDto(int secenekSayisi, params int[] dogruIndexler) => new()
    {
        Metin = " 2 + 2 kaçtır? ",
        SureSaniye = 20,
        Puan = 100,
        Secenekler = Enumerable.Range(0, secenekSayisi)
            .Select(i => new SecenekEkleDto { Metin = $"Şık {i + 1}", DogruMu = dogruIndexler.Contains(i) })
            .ToList()
    };

    [Theory]
    [InlineData(0, 1)]   // quizde hic soru yok -> ilk soru 1. sirada
    [InlineData(3, 4)]   // 3 soru var -> yeni soru 4. sirada
    public async Task Ekle_GecerliSoru_KaydedilirVeSiraOtomatikVerilir(int enBuyukSira, int beklenenSira)
    {
        // Arrange
        SoruEntity? kaydedilen = null;
        _repo.Setup(r => r.EnBuyukSiraAsync(_quizId)).ReturnsAsync(enBuyukSira);
        _repo.Setup(r => r.EkleAsync(It.IsAny<SoruEntity>()))
             .Callback<SoruEntity>(s => kaydedilen = s)
             .Returns(Task.CompletedTask);

        // Act
        var sonuc = await _servis.EkleAsync(_quizId, SoruDto(4, 2));

        // Assert
        Assert.True(sonuc.Basarili);
        Assert.NotNull(kaydedilen);
        Assert.Equal(beklenenSira, kaydedilen!.Sira);
        Assert.Equal(SoruTuru.CoktanSecmeli, kaydedilen.SoruTuru);
        Assert.Equal("2 + 2 kaçtır?", kaydedilen.Metin);
        Assert.Equal(new[] { 1, 2, 3, 4 }, kaydedilen.Secenekler.Select(s => s.Sira));
        Assert.True(kaydedilen.Secenekler[2].DogruMu);
        _repo.Verify(r => r.EkleAsync(It.IsAny<SoruEntity>()), Times.Once);   // tek seferde kayit
    }

    [Theory]
    [InlineData()]          // hic dogru yok
    [InlineData(0, 1)]      // iki dogru var
    public async Task Ekle_DogruSecenekSayisiBirDegil_HataDonerVeKaydetmez(params int[] dogruIndexler)
    {
        var sonuc = await _servis.EkleAsync(_quizId, SoruDto(4, dogruIndexler));

        Assert.False(sonuc.Basarili);
        Assert.False(sonuc.QuizYok);
        Assert.Equal("Tam olarak 1 doğru seçenek işaretlenmelidir.", sonuc.Mesaj);
        _repo.Verify(r => r.EkleAsync(It.IsAny<SoruEntity>()), Times.Never);
    }

    [Theory]
    [InlineData(1)]
    [InlineData(5)]
    public async Task Ekle_SecenekSayisi2ile4Disinda_HataDonerVeKaydetmez(int secenekSayisi)
    {
        var sonuc = await _servis.EkleAsync(_quizId, SoruDto(secenekSayisi, 0));

        Assert.False(sonuc.Basarili);
        Assert.Contains("Seçenek sayısı", sonuc.Mesaj);
        _repo.Verify(r => r.EkleAsync(It.IsAny<SoruEntity>()), Times.Never);
    }

    [Fact]
    public async Task Ekle_QuizYok_QuizBulunamadiDonerVeKaydetmez()
    {
        // Arrange
        var olmayanQuiz = Guid.NewGuid();
        _quizRepo.Setup(r => r.VarMiAsync(olmayanQuiz)).ReturnsAsync(false);

        // Act
        var sonuc = await _servis.EkleAsync(olmayanQuiz, SoruDto(4, 0));

        // Assert
        Assert.False(sonuc.Basarili);
        Assert.True(sonuc.QuizYok);
        _repo.Verify(r => r.EkleAsync(It.IsAny<SoruEntity>()), Times.Never);
    }

    [Fact]
    public async Task Listele_QuizYok_NullDoner()
    {
        _quizRepo.Setup(r => r.VarMiAsync(It.IsAny<Guid>())).ReturnsAsync(false);

        var sonuc = await _servis.ListeleAsync(Guid.NewGuid());

        Assert.Null(sonuc);
    }
}
