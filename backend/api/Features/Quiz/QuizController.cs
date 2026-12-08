using live_quiz.Features.Quiz.Dtos;
using Microsoft.AspNetCore.Mvc;

namespace live_quiz.Features.Quiz;

/// <summary>Endpointler: GET /api/quizler?kullaniciId=, POST /api/quizler, GET /api/quizler/{quizId}</summary>
[ApiController]
[Route("api/quizler")]
public class QuizController(IQuizServis servis) : ControllerBase
{
    /// <summary>Kullanicinin quizlerini listeler.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(List<QuizDto>), StatusCodes.Status200OK)]
    public async Task<IActionResult> Listele([FromQuery] Guid kullaniciId)
    {
        var liste = await servis.ListeleAsync(kullaniciId);
        return Ok(liste);
    }

    /// <summary>Yeni quiz olusturur.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(QuizDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Ekle([FromBody] QuizEkleDto dto)
    {
        var sonuc = await servis.EkleAsync(dto);
        if (sonuc == null)
            return BadRequest(new { mesaj = "Kullanıcı bulunamadı." });

        return CreatedAtAction(nameof(DetayGetir), new { quizId = sonuc.Id }, sonuc);
    }

    /// <summary>Quiz detayini sorulari ve secenekleriyle getirir.</summary>
    [HttpGet("{quizId:guid}")]
    [ProducesResponseType(typeof(QuizDetayDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> DetayGetir(Guid quizId)
    {
        var detay = await servis.DetayGetirAsync(quizId);
        if (detay == null)
            return NotFound(new { mesaj = "Quiz bulunamadı." });

        return Ok(detay);
    }
}
