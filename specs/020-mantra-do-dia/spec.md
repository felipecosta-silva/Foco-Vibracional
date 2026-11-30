# Spec 020: Mantra do dia (carta e lua)

> **Status:** feita por Claude em 2026-11-30, ainda não publicada.
> **Pedido do dono:** alinhar os mantras com a carta do dia e também com a fase da lua, quando fizer sentido com a carta. Os mantras podem ser um pouco maiores.
> **Regras:** `.specify/memory/constitution.md`, itens III.2 e III.3.

## O que mudou

- **`data/mantras-dia.js` (arquivo novo):** 56 mantras, um para cada combinação dos 14 temas da spec 016 com as 4 fases da lua. Cada mantra tem 3 frases.
  - **O tema** sai da carta do dia, pela mesma regra da afirmação do dia. Afirmação e mantra falam sempre do mesmo assunto.
  - **A fase da lua** dá o tom:
    - nova: semear e começar;
    - crescente: crescer e agir;
    - cheia: iluminar, colher e agradecer;
    - minguante: soltar e limpar.
  - **Como recitar:** cada fase tem a sua instrução. Por exemplo, na minguante, "a cada expiração, imagine o que pesa indo embora".
  - **Por que a lua faz sentido em todo tema:** a lua não troca o assunto da carta, só muda o verbo, se é tempo de plantar, fazer crescer, colher ou soltar. Toda área da vida cabe nesses quatro tempos.
- **`mantras.html#mantra-do-dia`:** um bloco novo logo abaixo da afirmação do dia. Mostra o mantra, a etiqueta do tema e da lua, o porquê (com link para a carta e o sentido da fase), o jeito de recitar e os botões Copiar, Ouvir e Favoritos. No tema Saúde aparece também a nota de que não substitui o médico.
- **Home:** uma linha no cartão "Afirmação do dia", "🌗 Mantra do dia para a lua minguante, no mesmo tema", com link para o bloco.
- **Código:**
  - `script/praticas.js`: `mantraDoDia(date)` e `renderMantraDoDia()`. A fase vem de `getLiveMoonData`.
  - `script/inicio.js`: chama a função.
  - `styles/styles.css`: classes `.mantra-dia*`.
  - `sw.js`: o arquivo novo entra no PRECACHE, e a versão passa a fv-v61.
- **Fica como estava:** os 40 mantras curtos de "Todos os mantras" e o sorteio.

## Testes

- A 1440 px e a 375 px, em Mantras e na Home, não há rolagem lateral e o console fica limpo.
- Em 30 dias simulados aparecem as 4 fases e 13 temas, e não falta mantra em nenhuma combinação.
- O tema do mantra é igual ao da afirmação do dia.
