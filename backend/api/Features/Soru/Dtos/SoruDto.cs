namespace live_quiz.Features.Soru.Dtos;

/// <summary>Soru listelemede donen veri.</summary>
public record SoruDto(
    Guid Id,
    string Metin,
    SoruTuru SoruTuru,
    int Sira,
    int SureSaniye,
    int Puan,
    List<SecenekDto> Secenekler
);
