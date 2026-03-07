using Backend.Build;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

BuildPolicy.Build(builder);
BuildDb.Build(builder);
BuildJwt.Build(builder);
BuildBlockchain.Build(builder);

var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();
app.UseCors("ReactCors");

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
