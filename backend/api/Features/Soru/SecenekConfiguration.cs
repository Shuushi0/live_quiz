using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace live_quiz.Features.Soru;

/// <summary>Secenek tablosunun kurallari.</summary>
public class SecenekConfiguration : IEntityTypeConfiguration<Secenek>
{
    public void Configure(EntityTypeBuilder<Secenek> builder)
    {
        builder.ToTable("Secenek");
        builder.HasKey(c => c.Id);

        builder.Property(c => c.Metin).HasMaxLength(500);

        // Ayni soruda iki secenek ayni sirada olamaz
        builder.HasIndex(c => new { c.SoruId, c.Sira }).IsUnique();
    }
}
