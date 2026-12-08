using live_quiz.Data;
using Microsoft.EntityFrameworkCore;

namespace live_quiz.Features.Soru;

public class SoruRepository(AppDbContext db) : ISoruRepository
{
    public async Task EkleAsync(Soru soru)
    {
        // Soru eklenince icindeki Secenekler listesi de eklenir;
        // tek SaveChanges = tek seferde (ya hepsi ya hicbiri) kayit
        db.Set<Soru>().Add(soru);
        await db.SaveChangesAsync();
    }

    public async Task<int> EnBuyukSiraAsync(Guid quizId)
    {
        // Soru yoksa Max null doner, "?? 0" ile 0 yapiyoruz
        return await db.Set<Soru>()
            .Where(s => s.QuizId == quizId)
            .MaxAsync(s => (int?)s.Sira) ?? 0;
    }

    public Task<List<Soru>> QuizeGoreListeleAsync(Guid quizId)
    {
        return db.Set<Soru>()
            .Include(s => s.Secenekler)
            .Where(s => s.QuizId == quizId && s.SilinmeTarihi == null)
            .OrderBy(s => s.Sira)
            .ToListAsync();
    }
}
