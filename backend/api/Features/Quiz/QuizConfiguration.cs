using live_quiz.Features.Kullanici;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace live_quiz.Features.Quiz;

/// <summary>Quiz tablosunun kurallari. AppDbContext bu sinifi otomatik bulur.</summary>
public class QuizConfiguration : IEntityTypeConfiguration<Quiz>
{
    public void Configure(EntityTypeBuilder<Quiz> builder)
    {
        builder.ToTable("Quiz");
        builder.HasKey(q => q.Id);

        builder.Property(q => q.Baslik).IsRequired().HasMaxLength(200);
        builder.Property(q => q.Aciklama).HasMaxLength(1000);

        // Enum veritabaninda sayi yerine yazi olarak dursun ("Statik", "HizaBagli")
        builder.Property(q => q.VarsayilanPuanlamaTuru).HasConversion<string>().HasMaxLength(20);

        // Kullanici 1 - N Quiz: kullanici silinirse quizleri de silinir
        builder.HasOne<KullaniciGirisi>()
            .WithMany()
            .HasForeignKey(q => q.KullaniciId)
            .OnDelete(DeleteBehavior.Cascade);

        // Quiz 1 - N Soru: quiz silinirse sorulari da silinir
        builder.HasMany(q => q.Sorular)
            .WithOne()
            .HasForeignKey(s => s.QuizId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
