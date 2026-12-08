using live_quiz.Data;
using Microsoft.EntityFrameworkCore;

namespace live_quiz.Features.Quiz;

public class QuizRepository(AppDbContext db) : IQuizRepository
{
    public async Task EkleAsync(Quiz quiz)
    {
        db.Set<Quiz>().Add(quiz);
        await db.SaveChangesAsync();
    }

    public Task<List<Quiz>> KullaniciyaGoreListeleAsync(Guid kullaniciId)
    {
        return db.Set<Quiz>()
            .Include(q => q.Sorular)                       // soru sayisi icin
            .Where(q => q.KullaniciId == kullaniciId && q.SilinmeTarihi == null)
            .OrderByDescending(q => q.OlusturulmaTarihi)   // en yeni en ustte
            .ToListAsync();
    }

    public Task<Quiz?> SorularlaGetirAsync(Guid quizId)
    {
        return db.Set<Quiz>()
            .Include(q => q.Sorular)
            .ThenInclude(s => s.Secenekler)
            .FirstOrDefaultAsync(q => q.Id == quizId && q.SilinmeTarihi == null);
    }

    public Task<bool> VarMiAsync(Guid quizId)
    {
        return db.Set<Quiz>().AnyAsync(q => q.Id == quizId && q.SilinmeTarihi == null);
    }
}
