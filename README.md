# Limorges

Site público da marca **Limorges** — conteúdo e orientação (presença, clareza, corpo e fé).

## Produção

**https://www.limorges.com** — publicado a partir da pasta `docs/` (GitHub Pages).

Custom domain: `CNAME` → `www.limorges.com`. HTTPS enforced no Pages.

Arquivos em `docs/` são a superfície pública (home, serviços, privacidade, termos).
O quadro pessoal local (`templo.html` e afins) fica na raiz do repositório para uso em localhost e **não** entra no site publicado.

## Estrutura pública (`docs/`)

| Arquivo | Função |
|---------|--------|
| `index.html` | Home Limorges |
| `limorges.css` | Estilos |
| `privacidade.html` | Privacidade |
| `termos.html` | Termos de uso |
| `robots.txt` / `sitemap.xml` | SEO |
| `CNAME` | Domínio |

## Desenvolvimento local

```bash
python3 scripts/templo_server.py
```

- Público: `http://127.0.0.1:8080/` (raiz) ou abra `docs/index.html`
- Templo: só em localhost via `templo.html`

## Atualizar o site publicado

1. Edite os arquivos em `docs/` (e sincronize `limorges.css` se mudar o design).
2. Commit e push em `main`.
3. GitHub Pages republica automaticamente a partir de `/docs`.
