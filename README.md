# Currículo — Manassés Fernandes Costa Neto

Currículo profissional interativo em HTML, CSS e JavaScript.

## Versões em PDF

- [Currículo em português](./curriculo-manasses-fernandes-costa-neto-pt.pdf)
- [Resume in English](./curriculo-manasses-fernandes-costa-neto-en.pdf)

Os PDFs são gerados a partir da página web e mantêm os links de contato e portfólio clicáveis.

## Visualizar localmente

Abra `index.html` diretamente no navegador ou execute um servidor estático na pasta do projeto:

```powershell
node -e "require('http').createServer((req,res)=>require('fs').readFile(req.url==='/'?'index.html':'.'+req.url,(e,d)=>res.end(e?'Not found':d)).listen(8000)"
```

Acesse `http://localhost:8000`.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie os arquivos deste diretório para a branch `main`.
3. Em **Settings > Pages**, configure:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
4. Aguarde a publicação da URL gerada pelo GitHub Pages.

O arquivo `.nojekyll` impede o Jekyll de processar os arquivos estáticos.
