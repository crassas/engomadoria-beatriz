# Engomadoria Beatriz Lavandaria

Site público: https://crassas.github.io/engomadoria-beatriz/

Montra digital responsiva, com selector de packs, pedidos por WhatsApp, roupa branca para Alojamento Local, consultas de limpeza têxtil, horário, perguntas frequentes e filme de apresentação.

## Fonte comercial
`CONTENT_TRUTH.md` é a referência comercial mais recente. Os preços actuais dos packs mensais são 29 €, 49 €, 69 € e 89 € para 20, 40, 60 e 80 peças, com recolha e entrega ao domicílio sujeitas à área e condições confirmadas pela Beatriz. O serviço de roupa branca de AL é 2 €/kg. Telefone: 923 250 845.

Os dados são definidos uma vez em `src/data.mjs` e usados para construir a página principal, preços, perguntas frequentes, contactos, JSON-LD e llms.txt.

## Desenvolvimento
- `npm ci`
- `npm run build`
- `npm run video:render`
- `npm run verify`
- `npm run preview`

O GitHub Actions renderiza o filme Remotion e verifica os percursos num navegador real. Guarda o vídeo e as provas em `.review/`.

## Beatriz e Elite: irmãs, não gémeas (22/12/2026)
A pedido do João, cada empresa tem a sua essência. A Beatriz usa a letra redonda Nunito, o rosa e o azul-petróleo do logótipo, filmes de roupa a ser cuidada e fotografias em janela redonda, como a porta da máquina de lavar. A página da Elite dentro deste site guarda a DM Sans, o azul e o dourado.

Não voltar a: talões pendurados, ícones desenhados à mão, blocos em azul da Elite. Os ícones vêm de `src/icones.mjs` (Tabler e WhatsApp oficial). A página está em `src/pagina.mjs`; estilos em `src/beatriz.css`; filmes em `docs/assets/filmes`. Créditos em `materiais/CREDITOS-IMAGENS.md`.

## Informação por confirmar
Os filmes e as fotografias de banco estão identificados como ilustrativos. Falta confirmar com a D. Beatriz se a carrinha é a dela.

Mudança de instalações a 24/12/2026: o site não mostra morada nem horário de loja. Morada anterior: Praça das Flores 42, Porto. Código postal 4300-401, conforme a ficha do Google (22/12/2026). A página não inventa avaliações, disponibilidade, recolha, entrega ou prazos. A estratégia local deve usar a morada real, de forma consistente. O site é indexável sem Google Business; não existe garantia de posição ou de citação por sistemas de IA.

Publicação: GitHub Pages, pasta `docs` da branch `main`.
