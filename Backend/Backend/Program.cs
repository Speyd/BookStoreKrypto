using Backend.Build;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

BuildPolicy.Build(builder);
BuildDb.Build(builder);
BuildJwt.Build(builder);

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}
https://res.cloudinary.com/dvq5kvhpy/image/upload/v1772277890/hK8EYD7Qw8dMCJsDHmSUlmBjTLEuSK0UIL3GQPNf.jpg_1_juydie.webp
app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.UseCors("ReactCors");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
