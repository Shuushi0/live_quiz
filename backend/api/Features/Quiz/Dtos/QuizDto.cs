namespace live_quiz.Features.Quiz.Dtos;

/// <summary>Quiz listesinde (Quizlerim ekrani) her kart icin donen veri.</summary>
public record QuizDto(
    Guid Id,
    string Baslik,
    string? Aciklama,
    PuanlamaTuru VarsayilanPuanlamaTuru,
    int VarsayilanSureSaniye,
    int SoruSayisi,
    DateTime OlusturulmaTarihi
);
