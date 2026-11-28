# Spec 019: Forma e vela, qual a intenção

> **Status:** feita por Claude em 2026-11-27. Não publicada.
> **Pedido do dono:** ensinar, na parte de ponto riscado, o que significa cada forma (triângulo, círculo dentro do triângulo etc.) e cada lugar de vela (só no centro, uma em cada ponta etc.), com a intenção de cada um. O dono perguntou também sobre as mandalas.
> **Ponto de partida:** a foto e a descrição de uma firmeza de um guia da casa do dono, enviadas em 27/11/2026. Elas serviram só de inspiração: pela constituição, o site não descreve o ponto riscado de uma entidade específica. Por isso não entram a foto nem o nome do guia.

## O que mudou

- **`simbolos.html#forma-e-vela`:** seção nova depois de "A Cartografia Sagrada da Pemba", com o selo "Só com orientação". Traz:
  - **6 formas:** círculo (e dois círculos), triângulo (com a ponta para cima ou para baixo), círculo dentro do triângulo, triângulo dentro do círculo, quadrado e base quadrada, e seta em volta do círculo (horário e anti-horário).
  - **6 lugares de vela:** uma vela só no centro, uma em cada ponta, velas em volta do círculo, duas lado a lado no centro, vela onde duas linhas se encontram e velas nos quatro cantos.
  - **Desenhos:** um pequeno SVG em cada cartão.
  - **"E a cor?":** resumo das cores, com link para a Firmeza.
  - **"Lendo uma firmeza inteira, de dentro para fora":** um exemplo genérico de leitura, sem nome de entidade e sem foto, com a frase "serve para aprender a ler, não para copiar".
  - **"E a mandala?":** a mandala serve para contemplar, e o círculo da firmeza, para guardar.
  - **Duas pessoas no centro:** o trabalho pede o consentimento das duas (III.3).
- **Ajustes de tom (III.2) no que já existia:**
  - "Nenhuma densidade inferior consegue ultrapassar esse escudo" passou a ser "a intenção é criar um campo de contenção e proteção".
  - As "ondas beta e alfa" da mandala viraram linguagem simples.
  - "Harmoniza a estrutura celular" saiu da legenda da Flor da Vida.
- **Link:** a seção "Gramática dos Símbolos Riscados" ganhou o `id="ponto-riscado-gramatica"`, para receber o link da seção nova.
- **CSS:** classes `.fe-*` no fim de `styles/styles.css`, só com tokens.
- **`sw.js`:** fv-v60.

## Para o dono confirmar

As cores (azul para águas, verde para matas, amarelo para alegria e prosperidade, branco para Oxalá) e o sentido do giro (anti-horário limpa, horário fixa) vieram do texto enviado. Estão escritos como "em muitas casas". Se a casa ensina diferente, ajustar.

## Testes

- A 1440 px e a 375 px aparecem os 12 cartões, sem rolagem lateral e com o console limpo.
- O link "Flechas & Setas" chega ao alvo.
