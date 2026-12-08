using live_quiz.Data;
using Microsoft.EntityFrameworkCore;

namespace live_quiz.Features.Kullanici;

public class KullaniciRepository(AppDbContext db) : IKullaniciRepository
{
    public Task<bool> EmailVarMiAsync(string email)
        => db.Set<KullaniciGirisi>().AnyAsync(k => k.Email == email);

    public async Task EkleAsync(KullaniciGirisi kullanici)
    {
        db.Set<KullaniciGirisi>().Add(kullanici);
        await db.SaveChangesAsync();
    }

    public Task<KullaniciGirisi?> EmailIleGetirAsync(string email)
    {
        return db.Set<KullaniciGirisi>().FirstOrDefaultAsync(k => k.Email == email);
    }

    // Quiz eklerken kullanicinin var olup olmadigina bakmak icin
    public Task<bool> VarMiAsync(Guid id)
        => db.Set<KullaniciGirisi>().AnyAsync(k => k.Id == id);
}
