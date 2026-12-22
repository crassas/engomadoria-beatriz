import fs from 'node:fs';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
import {business as b,wa,generalMessage,packMessage} from '../src/data.mjs';
import {escape,icon,icons,mapsUrl,header,footer,dock,faqs,home,elite,eliteServices} from '../src/pagina.mjs';
const revision=createHash('sha256').update(fs.readFileSync('src/beatriz.css')).update(fs.readFileSync('src/beatriz.js')).update(fs.readFileSync('src/data.mjs')).update(fs.readFileSync('src/pagina.mjs')).update(fs.readFileSync('src/horario.mjs')).update(fs.readFileSync('src/icones.mjs')).update(fs.readFileSync('docs/assets/photos/beatriz-logo.webp')).digest('hex').slice(0,12);
const schema={ '@context':'https://schema.org','@graph':[
 {'@type':'DryCleaningOrLaundry','@id':b.url+'#negocio',name:b.fullName,description:'Engomadoria e lavandaria na Praça das Flores, Porto, com cerca de 20 anos de experiência. Packs mensais de engomadoria, recolha e entrega no Grande Porto a partir de 25 peças e lavandaria para Alojamento Local a 2 €/kg.',url:b.url,telephone:b.phone,priceRange:'€29–€89',image:b.url+'assets/photos/beatriz-editorial-og.jpg',address:{'@type':'PostalAddress',streetAddress:b.streetAddress,postalCode:b.postalCode,addressLocality:b.city,addressRegion:'Porto',addressCountry:'PT'},areaServed:'Grande Porto',paymentAccepted:'Dinheiro, MB WAY',openingHoursSpecification:[{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday'],opens:'10:00',closes:'12:30'},{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday'],opens:'14:00',closes:'19:00'},{'@type':'OpeningHoursSpecification',dayOfWeek:'Saturday',opens:'10:00',closes:'15:00'}],hasOfferCatalog:{'@type':'OfferCatalog',name:'Packs mensais de engomadoria e limpeza têxtil',itemListElement:[...b.packs.map(p=>({'@type':'Offer',price:String(p.price),priceCurrency:'EUR',itemOffered:{'@type':'Service',name:`Pack mensal de engomadoria — ${p.pieces} peças`}})),{'@type':'Offer',price:'2',priceCurrency:'EUR',itemOffered:{'@type':'Service',name:'Lavandaria para Alojamento Local — serviço completo por kg'}},...b.services.map(name=>({'@type':'Offer',itemOffered:{'@type':'Service',name}}))]}},
 {'@type':'WebSite','@id':b.url+'#website',url:b.url,name:b.name,inLanguage:'pt-PT',publisher:{'@id':b.url+'#negocio'}},
 {'@type':'FAQPage','@id':b.url+'#faq',mainEntity:b.faq.map(([q,a])=>({'@type':'Question',name:q,acceptedAnswer:{'@type':'Answer',text:a}}))}
]};
// Describe only content that is visible on this particular page.
const schemaForPage=(title,description,route='')=>{
  const pageUrl=b.url+route;
  const hasFaq=route===''||route==='perguntas-frequentes/';
  const graph=schema['@graph'].filter(node=>hasFaq||node['@type']!=='FAQPage').map(node=>{
    if(node['@type']==='FAQPage')return {...node,'@id':pageUrl+'#faq'};
    if(node['@type']==='DryCleaningOrLaundry'&&route!==''&&route!=='precos/'){
      const {hasOfferCatalog,...entity}=node;
      return entity;
    }
    return node;
  });
  graph.push({'@type':'WebPage','@id':pageUrl+'#webpage',url:pageUrl,name:title,description,
    inLanguage:'pt-PT',isPartOf:{'@id':b.url+'#website'},about:{'@id':b.url+'#negocio'},
    mainEntity:{'@id':pageUrl+(hasFaq?'#faq':'#negocio')}});
  // Service and contact pages refer to the one canonical business entity.
  if(!hasFaq)graph.at(-1).mainEntity={'@id':b.url+'#negocio'};
  if(route==='recolha-entrega-engomadoria-porto/'){
    const serviceId=pageUrl+'#servico';
    graph.at(-1).mainEntity={'@id':serviceId};
    graph.push({'@type':'Service','@id':serviceId,name:'Engomadoria com recolha e entrega no Grande Porto',serviceType:'Recolha e entrega de roupa para engomadoria',url:pageUrl,provider:{'@id':b.url+'#negocio'},areaServed:{'@type':'AdministrativeArea',name:'Grande Porto'},description:'Serviço de recolha e entrega para engomadoria a partir de 25 peças, sujeito a confirmação de zona, disponibilidade e prazo.'});
  }
  return {'@context':'https://schema.org','@graph':graph};
};
const head=(title,description,route='')=>`<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff"><title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${b.url+route}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_PT"><meta property="og:site_name" content="${b.name}"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${b.url+route}"><meta property="og:image" content="${b.url}assets/photos/beatriz-editorial-og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${b.url}assets/photos/beatriz-editorial-og.jpg"><link rel="icon" href="/favicon.ico" type="image/x-icon"><link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180"><link rel="stylesheet" href="${route?'../':''}assets/beatriz.css?v=${revision}"><script type="application/ld+json">${JSON.stringify(schemaForPage(title,description,route))}</script>${route?'':`<link rel="preload" href="assets/filmes/camisa-m.webp" as="image" media="(max-width:820px)" fetchpriority="high"><link rel="preload" href="assets/filmes/camisa-d.webp" as="image" media="(min-width:821px)" fetchpriority="high">`}<link rel="preload" href="/assets/fonts/nunito.woff2" as="font" type="font/woff2" crossorigin><script src="/assets/beatriz.js?v=${revision}" defer></script></head>`;
const html=head('Engomadoria no Porto | Praça das Flores e recolha | Beatriz','Engomadoria na Praça das Flores 42, Porto. Packs de engomar e recolha no Grande Porto a partir de 25 peças. Lavandaria para Alojamento Local a 2 €/kg.')+`<body>${home}</body></html>`;
fs.writeFileSync('docs/index.html',html);
fs.writeFileSync('docs/assets/engomadoria-beatriz.vcf',['BEGIN:VCARD','VERSION:3.0','FN:Engomadoria Beatriz','N:;Engomadoria Beatriz;;;','ORG:Engomadoria Beatriz Lavandaria','TEL;TYPE=CELL:'+b.phone,`ADR;TYPE=WORK:;;${b.streetAddress};${b.city};;${b.postalCode};Portugal`,'URL:'+b.url,'END:VCARD',''].join('\r\n'));
const subpages=[
 ['recolha-entrega-engomadoria-porto/',
 'Engomadoria com recolha e entrega no Porto | Beatriz',
 'Recolha e entrega de roupa para engomadoria no Grande Porto, a partir de 25 peças. Consulte os packs mensais e confirme a disponibilidade por WhatsApp.',
 `<h1>Engomadoria com recolha e entrega no Grande Porto.</h1>
 <p>Se precisa de passar roupa a ferro, pode escolher um pack mensal da Engomadoria Beatriz e pedir a recolha e entrega ao domicílio. O serviço abrange zonas do Grande Porto, mediante confirmação da morada e da disponibilidade.</p>
 <h2>Como funciona a recolha e entrega?</h2>
 <div class="hours"><div><span>Escolher o serviço</span><b>Veja os packs mensais de engomadoria.</b></div><div><span>Confirmar a morada</span><b>A recolha e entrega exige pelo menos 25 peças.</b></div><div><span>Combinar os detalhes</span><b>A Beatriz confirma o dia, a disponibilidade e o prazo.</b></div><div><span>Preparar o pedido</span><b>Pagamento antecipado em dinheiro ou MB WAY.</b></div></div>
 <h2>Preços, quantidades e prazos</h2>
 <p>Os packs mensais incluem 20 peças por 29 €, 40 peças por 49 €, 60 peças por 69 € e 80 peças por 89 €. O pack de 20 peças não atinge, por si só, o mínimo de 25 peças para recolha e entrega. Para esse mínimo, cada peça de maior dimensão conta como duas. Por exemplo, 23 peças normais e uma de maior dimensão atingem o mínimo. Consulte todas as opções na <a href="../precos/">preços dos packs de engomadoria</a>.</p>
 <p>O prazo habitual da engomadoria é de até 72 horas; as condições específicas de recolha, entrega e serviços especiais devem ser confirmadas antes do pedido. Alterações ou cancelamentos devem ser comunicados com pelo menos 24 horas de antecedência.</p>
 <h2>Onde fica a loja?</h2>
 <p>A Engomadoria Beatriz recebe clientes na <strong>Praça das Flores 42, Porto</strong>. Também pode deixar e levantar a roupa diretamente na loja, dentro do <a href="../contactos/">horário publicado</a>.</p>
 <h2>Confirme a recolha e entrega para a sua zona</h2>
 <p>Indique o local da recolha, a quantidade aproximada de peças e a data pretendida. A confirmação do serviço é feita diretamente pela Beatriz.</p>
 <a class="cta" href="${wa('Olá, Beatriz! Preciso de engomadoria com recolha e entrega. A minha zona é: [indicar zona]. Tenho cerca de [indicar quantidade] peças. Podem confirmar disponibilidade e condições?')}">${icon('wa')}<span>Pedir confirmação no WhatsApp</span></a>`],
 ['precos/','Preços de Engomadoria no Porto — Packs desde 29€ | Beatriz','Packs de engomadoria desde 29€ (20 peças) até 89€ (80 peças), com recolha no Grande Porto a partir de 25 peças. Peça pelo WhatsApp 923 250 845 — Praça das Flores 42, Porto.',`<h1>Preços dos packs de engomadoria</h1><p>Preços fixos: escolha a quantidade de roupa e fale com a Beatriz. A recolha e entrega está disponível no Grande Porto a partir de 25 peças.</p><h2>Escolha a quantidade</h2><div class="sub-prices">${b.packs.map(p=>`<a href="${wa(packMessage(p))}"><h3>${p.pieces} peças — ${p.price} €</h3><b>${p.price} €</b><span>Pedir no WhatsApp ${icon('wa')}</span></a>`).join('')}</div><p><strong>Como contamos:</strong> peças de maior dimensão contam como duas peças. Engomadoria: prazo habitual até 72 horas. Pagamento antecipado em dinheiro ou MB WAY.</p><p><strong>Recolha e entrega:</strong> mínimo de 25 peças por serviço. Para esse mínimo, cada peça de maior dimensão conta como duas. O pack de 20 peças não atinge, por si só, esse mínimo. <a href="../recolha-entrega-engomadoria-porto/">Consultar condições de recolha e entrega no Grande Porto</a>.</p><h2>Alojamento Local — 2 €/kg: lavar, secar, dobrar e engomar</h2><p>Serviço completo a <strong>2 €/kg</strong>: lavar, secar, dobrar e engomar. Pode ser recorrente; o prazo é confirmado conforme o volume e o serviço.</p><a class="cta" href="${wa('Olá, Beatriz! Gostaria de informações sobre o serviço completo para Alojamento Local a 2 €/kg.')}">Consultar condições ${icon('wa')}</a>`],
 ['perguntas-frequentes/','Perguntas frequentes | Engomadoria Beatriz','Respostas sobre packs de engomadoria, roupa branca para Alojamento Local, limpeza têxtil, horário e pedidos por WhatsApp.',`<h1>As suas dúvidas. Sem rodeios.</h1><div class="faq-list">${faqs}</div>`],
 ['contactos/','Engomadoria Beatriz — Praça das Flores 42, Porto | Contactos','Engomadoria na Praça das Flores 42, Porto. Ligue ou mande WhatsApp para 923 250 845: packs desde 29€ e recolha no Grande Porto a partir de 25 peças.',`<h1>Fale com a Beatriz.</h1><p class="contact-phone"><a href="tel:${b.phone}">${b.displayPhone}</a></p><a class="cta" href="${wa(generalMessage)}">${icon('wa')}<span>Abrir WhatsApp</span></a><div class="hours"><h2>Horário</h2><div><span>Segunda a sexta-feira</span><b>10:00–12:30 e 14:00–19:00</b></div><div><span>Sábado · loja</span><b>10:00–15:00</b></div><div><span>Domingos e feriados</span><b>Encerrado</b></div></div><p><strong>Chamadas e novos pedidos:</strong> prefira dias úteis até às 18:00.</p><h2>Morada da loja no Porto</h2><p>Visite a Engomadoria Beatriz em <strong>${b.streetAddress}, ${b.city}</strong>. Consulte o horário antes de se deslocar.</p><p>Se preferir não se deslocar, consulte o <a href="../recolha-entrega-engomadoria-porto/">serviço de engomadoria com recolha e entrega</a>, disponível mediante confirmação da zona e a partir de 25 peças.</p><p class="contact-address"><strong>Morada da loja:</strong> ${b.streetAddress}, ${b.city}.</p><a class="link" href="${escape(mapsUrl)}" target="_blank" rel="noopener noreferrer">Ver percurso no Google Maps ${icon('arrow')}</a>`],
 ['termos/','Termos de utilização do serviço | Engomadoria Beatriz','Termos do serviço da Engomadoria Beatriz: preços, pré-pagamento, recolha e entrega, alterações e cancelamentos, e problemas com uma peça ou com o serviço.',`<h1>Termos de utilização do serviço.</h1><p>Estes termos descrevem o serviço da Engomadoria Beatriz, na Praça das Flores 42, Porto.</p><h2>Serviço</h2><p>A Engomadoria Beatriz presta serviços de engomadoria, lavandaria e limpeza têxtil na loja da Praça das Flores 42, Porto, e com recolha e entrega no Grande Porto.</p><h2>Preços</h2><p>Packs mensais: 20 peças 29 €, 40 peças 49 €, 60 peças 69 €, 80 peças 89 €. Alojamento Local: 2 €/kg, serviço completo (lavar, secar, dobrar, engomar). Peças de maior dimensão contam como duas peças. O tratamento de manchas tem preço próprio, confirmado caso a caso.</p><h2>Pagamento</h2><p>O serviço é pré-pago, em dinheiro ou MB WAY.</p><h2>Recolha e entrega</h2><p>Disponível no Grande Porto, com um mínimo de 25 peças por serviço. O prazo habitual da engomadoria é até 72 horas. Para Alojamento Local, tratamento de manchas e outros serviços, o prazo é confirmado caso a caso.</p><h2>Alterações e cancelamentos</h2><p>Alterações ou cancelamentos devem ser comunicados com pelo menos 24 horas de antecedência.</p><h2>Problemas com uma peça ou com o serviço</h2><p>Fale diretamente com a D. Beatriz. Cada situação é analisada diretamente com o cliente para encontrar uma solução. Se o serviço não puder ser realizado, a solução — reembolso ou reagendamento — é combinada diretamente com a Beatriz antes de avançar.</p><h2>Contacto</h2><p>Praça das Flores 42, Porto. Telefone/WhatsApp 923 250 845. Chamadas e novos pedidos: dias úteis até às 18:00.</p><p><small>Última atualização: novembro de 2026.</small></p>`]
];
for(const [route,title,desc,body] of subpages){fs.mkdirSync('docs/'+route,{recursive:true});fs.writeFileSync('docs/'+route+'index.html',head(title,desc,route)+`<body class="subpage">${icons}${header('../')}<main class="wrap sub-content">${body}</main>${footer('../')}${dock('../')}</body></html>`);}

const eliteRoute='grupo-elite-limpeza/';
const eliteUrl=b.url+eliteRoute;
const elitePhone='+351928402547';
const eliteEmail='grupoelitelimpeza@gmail.com';
const eliteSchema={'@context':'https://schema.org','@type':'ProfessionalService','@id':eliteUrl+'#negocio',name:'Grupo Elite Limpeza',url:eliteUrl,telephone:elitePhone,email:eliteEmail,areaServed:'Porto e arredores',slogan:'Limpeza profissional',hasOfferCatalog:{'@type':'OfferCatalog',name:'Serviços de limpeza profissional',itemListElement:eliteServices.map(name=>({'@type':'Offer',itemOffered:{'@type':'Service',name}}))}};

fs.mkdirSync('docs/'+eliteRoute,{recursive:true});
fs.writeFileSync('docs/'+eliteRoute+'index.html',`<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a2958"><title>Limpezas pós-obras e Alojamento Local | Grupo Elite Limpeza</title><link rel="icon" href="/favicon.ico" type="image/x-icon"><link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180"><meta name="description" content="Peça orçamento ao Grupo Elite Limpeza para limpezas pós-obras, Alojamento Local, comércio, casas e apartamentos no Porto e arredores."><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${eliteUrl}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_PT"><meta property="og:site_name" content="Grupo Elite Limpeza"><meta property="og:title" content="Limpezas pós-obras e Alojamento Local | Grupo Elite Limpeza"><meta property="og:description" content="Peça orçamento ao Grupo Elite Limpeza para limpezas pós-obras, Alojamento Local, comércio, casas e apartamentos no Porto e arredores."><meta property="og:url" content="${eliteUrl}"><meta property="og:image" content="${b.url}assets/photos/elite/quarto-com-cama-feita.webp"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${b.url}assets/photos/elite/quarto-com-cama-feita.webp"><link rel="stylesheet" href="../assets/beatriz.css?v=${revision}"><script type="application/ld+json">${JSON.stringify(eliteSchema)}</script></head><body class="casa-elite">${elite}</body></html>`);

// 404 com marca: o GitHub Pages serve docs/404.html com código 404. Caminhos absolutos, porque a página é servida em qualquer profundidade de URL.
fs.writeFileSync('docs/404.html',`<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#ffffff"><title>Página não encontrada | Engomadoria Beatriz</title><meta name="description" content="A página que procura não existe. Engomadoria Beatriz, Praça das Flores 42, Porto — packs de engomadoria de 29 € a 89 € e recolha ao domicílio a partir de 25 peças."><meta name="robots" content="noindex,follow"><link rel="icon" href="/favicon.ico" type="image/x-icon"><link rel="icon" href="/assets/favicon-96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png" sizes="180x180"><link rel="stylesheet" href="/assets/beatriz.css?v=${revision}"></head><body class="subpage">${icons}${header('/')}<main class="wrap sub-content"><h1>Esta página não existe.</h1><p>O endereço pode ter mudado ou ter uma gralha. A Engomadoria Beatriz continua na <strong>Praça das Flores 42, 4300-401 Porto</strong>, com packs mensais de engomadoria de <strong>29 € a 89 €</strong> e recolha ao domicílio a partir de 25 peças.</p><p><a class="cta" href="/">Ir para a página inicial ${icon('arrow')}</a></p><p><a class="cta" href="/precos/">Ver preços dos packs ${icon('arrow')}</a></p><p>Prefere falar connosco? <a href="tel:${b.phone}">Telefone ${b.displayPhone}</a> · Segunda a sexta-feira 10:00–12:30 e 14:00–19:00 · Sábado 10:00–15:00.</p></main>${footer('/')}${dock('/')}</body></html>`);

fs.copyFileSync('src/beatriz.css','docs/assets/beatriz.css');
await build({entryPoints:['src/beatriz.js'],bundle:true,minify:true,format:'iife',target:['safari15','chrome100','firefox100'],outfile:'docs/assets/beatriz.js'});
fs.writeFileSync('docs/assets/favicon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#cf2465"/><text x="32" y="47" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="48" fill="white">B</text></svg>');
// Keep the static privacy page discoverable after every rebuild.
fs.writeFileSync('docs/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${b.url}sitemap.xml\n`);
fs.writeFileSync('docs/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['',...subpages.map(p=>p[0]),'privacidade/',eliteRoute].map(route=>`<url><loc>${b.url+route}</loc></url>`).join('')}</urlset>`);
fs.writeFileSync('docs/llms.txt',`# Engomadoria Beatriz Lavandaria

> Engomadoria com cerca de 20 anos de experiência, packs mensais, recolha e entrega no Grande Porto a partir de 25 peças, lavandaria para Alojamento Local e serviços de limpeza têxtil. Pedidos por WhatsApp.

## Contacto
- Morada da loja: ${b.streetAddress}, ${b.city}.
- Telefone: ${b.displayPhone}
- WhatsApp: https://wa.me/351923250845
- Para chamadas e novos pedidos: preferencialmente dias úteis até às 18:00.

## Packs mensais
${b.packs.map(p=>`- ${p.pieces} peças: ${p.price} €`).join('\n')}
- Preços fixos.
- Cada peça fica entre 1,11 € e 1,45 €, conforme o pack.
- Peças de maior dimensão contam como duas peças.
- Engomadoria: prazo habitual até 72 horas.
- Pagamento: pré-pagamento em dinheiro ou MB WAY.

## Recolha e entrega
- Área: Grande Porto.
- Mínimo: 25 peças por serviço de recolha/entrega.
- Alterações ou cancelamentos: mínimo 24 horas de antecedência.

## Alojamento Local
- Serviço completo: 2 €/kg.
- Inclui lavar, secar, dobrar e engomar.
- Serviço recorrente disponível.
- O prazo é confirmado conforme o volume e o serviço.

## Serviços adicionais
- Tratamento de manchas disponível com preço próprio e possível aumento de prazo.
- ${b.services.join('\n- ')}
- Alguns serviços recorrem a parceiro especializado; prazo e orçamento são confirmados antes de avançar.
- O cliente pode indicar preferências de preparação, como cabides, roupa dobrada e cuidados específicos.

## Horário da loja
- Segunda a sexta-feira: 10:00–12:30 e 14:00–19:00
- Sábado: 10:00–15:00
- Domingos e feriados: encerrado

## Páginas
- [Packs e serviços](${b.url})
- [Preços](${b.url}precos/)
- [Recolha e entrega no Grande Porto](${b.url}recolha-entrega-engomadoria-porto/)
- [Perguntas frequentes](${b.url}perguntas-frequentes/)
- [Contactos](${b.url}contactos/)
- [Termos](${b.url}termos/)
`);
// Resultados do site: o mesmo contador de visitas e contactos em todas as páginas públicas.
fs.copyFileSync('src/resultados.js','docs/assets/resultados.js');
for(const file of fs.readdirSync('docs',{recursive:true}).filter(f=>f.endsWith('.html'))){
  const path='docs/'+file,html=fs.readFileSync(path,'utf8');
  if(!html.includes('/assets/resultados.js'))fs.writeFileSync(path,html.replace('</body>','<script src="/assets/resultados.js?v='+revision+'" defer></script></body>'));
}
console.log(`Built ${subpages.length+2} static pages, bundled Motion, sitemap and llms.txt.`);
