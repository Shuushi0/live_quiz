namespace live_quiz.Features.Quiz;

/// <summary>Veritabani erisimi. Is kurali yazilmaz, sadece sorgu/kayit.</summary>
public interface IQuizRepository
{
    Task EkleAsync(Quiz quiz);
    Task<List<Quiz>> KullaniciyaGoreListeleAsync(Guid kullaniciId);
    Task<Quiz?> SorularlaGetirAsync(Guid quizId);
    Task<bool> VarMiAsync(Guid quizId);
}
