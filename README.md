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

## Família Beatriz e Elite (22/12/2026)
A pedido do João, o site partilha a base do Grupo Elite Limpeza: letra DM Sans, azul `#0a2958`, cabeçalho, cartões, passos e barra de contacto. A Beatriz guarda o rosa do logótipo (`#c8174f`), o cabide e os talões cor-de-rosa e azuis que se veem nas fotografias. A página está em `src/pagina.mjs`; estilos em `src/beatriz.css`.

O filme de abertura saiu: tapava a página cerca de 6 segundos e a carrinha trazia o nome mal escrito. As fotografias de banco usadas na página da Elite foram trocadas por fotografias reais da equipa.


## Informação por confirmar
A fotografia dos cabides está identificada como imagem ilustrativa até a D. Beatriz confirmar se é da loja. Falta também confirmar se a carrinha é a dela.

Morada confirmada: Praça das Flores 42, Porto. Código postal 4300-401, conforme a ficha do Google (22/12/2026). A página não inventa avaliações, disponibilidade, recolha, entrega ou prazos. A estratégia local deve usar a morada real, de forma consistente. O site é indexável sem Google Business; não existe garantia de posição ou de citação por sistemas de IA.

Publicação: GitHub Pages, pasta `docs` da branch `main`.
