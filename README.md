# Limorges + O Meu Templo

Site público de **Limorges** e quadro pessoal de **Rafael Borges** (oculto).

## Produção

**https://www.limorges.com** — home pública da marca Limorges (conteúdo e orientação).

Custom domain via GitHub Pages (`CNAME` → `limorges.com`). No registrador, aponta o DNS do domínio para o Pages da conta `limorges`.

O Meu Templo **não** aparece na navegação pública. Em produção só abre com unlock local (5 cliques rápidos na palavra Limorges na home, que grava `localStorage` e abre `templo.html`).

## Estrutura

| Arquivo | Função |
|---------|--------|
| `index.html` | Home pública Limorges |
| `limorges.css` | Estilos da home pública |
| `templo.html` | O Meu Templo (área pessoal, `noindex`) |
| `styles.css` | Estilos do templo |
| `app.js` | Dados dinâmicos do templo |
| `objetivos.json` | Fila de bens/experiências |
| `experiencias.json` | Blocos da secção Experiências |
| `CNAME` | Domínio `limorges.com` |
| `scripts/templo_server.py` | Servidor local com API de escrita |
| `scripts/reorder_objetivos.py` | Reordena ranks/`price_brl` dos `open` **só sob pedido** |

## Desenvolvimento local (com gravação)

```bash
python3 scripts/templo_server.py
```

- Público: `http://127.0.0.1:8080/`
- Templo: `http://127.0.0.1:8080/templo.html` (link “Meu Templo” visível automaticamente em localhost)

Em localhost os cards de objetivos mostram Presente / Já tenho / Reabrir.

## Reordenar fila

```bash
python3 scripts/reorder_objetivos.py cafe-colombiano lava-loucas-samsung ...
python3 scripts/reorder_objetivos.py --prices cafe-colombiano=200
```

## Atualizar o site publicado

1. Edite os arquivos neste repositório (ou grave via servidor local).
2. Faça commit e push para `main`.
3. O GitHub Pages republica automaticamente.
