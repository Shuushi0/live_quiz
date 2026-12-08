using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace live_quiz.Features.Soru;

/// <summary>Soru tablosunun kurallari. (Quiz ile iliskisi QuizConfiguration'da.)</summary>
public class SoruConfiguration : IEntityTypeConfiguration<Soru>
{
    public void Configure(EntityTypeBuilder<Soru> builder)
    {
        builder.ToTable("Soru");
        builder.HasKey(s => s.Id);

        builder.Property(s => s.Metin).IsRequired().HasMaxLength(4000);
        builder.Property(s => s.SoruTuru).HasConversion<string>().HasMaxLength(20);

        // Ayni quizde iki soru ayni sirada olamaz
        builder.HasIndex(s => new { s.QuizId, s.Sira }).IsUnique();

        // Soru 1 - N Secenek: soru silinirse secenekleri de silinir
        builder.HasMany(s => s.Secenekler)
            .WithOne()
            .HasForeignKey(c => c.SoruId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
