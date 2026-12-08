namespace live_quiz.Features.Soru;

public interface ISoruRepository
{
    Task EkleAsync(Soru soru);                       // secenekleriyle birlikte
    Task<int> EnBuyukSiraAsync(Guid quizId);         // hic soru yoksa 0
    Task<List<Soru>> QuizeGoreListeleAsync(Guid quizId);
}
