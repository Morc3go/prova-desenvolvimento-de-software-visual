using API.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
    options.AddPolicy("Acesso Total",
        configs => configs
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod())
);

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var ctx = scope.ServiceProvider.GetRequiredService<AppDataContext>();
    ctx.Database.EnsureCreated();
}

app.UseCors("Acesso Total");

app.MapGet("/", () => "Matheus Urban");

app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    if (ctx.Chamados.Any())
    {
        return Results.Ok(ctx.Chamados.ToList());
    }
    return Results.NotFound("Nenhum chamado encontrado");
});

app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Chamado? chamado = ctx.Chamados.Find(id);
    if (chamado is null)
    {
        return Results.NotFound("Chamado não encontrado");
    }

    if (chamado.Status == "Aberto")
    {
        chamado.Status = "Em atendimento";
    }
    else if (chamado.Status == "Em atendimento")
    {
        chamado.Status = "Resolvido";
    }

    ctx.Chamados.Update(chamado);
    ctx.SaveChanges();
    return Results.Ok(chamado);
});

app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(c => c.Status == "Aberto" || c.Status == "Em atendimento")
        .ToList();
    return Results.Ok(chamados);
});

app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    var chamados = ctx.Chamados
        .Where(c => c.Status == "Resolvido")
        .ToList();
    return Results.Ok(chamados);
});

app.Run();
