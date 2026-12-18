import type { Locale } from './site';

/**
 * Oakenmile case study copy. Images live in /public/assets/oakenmile (store screenshots taken
 * from oakenmile.com on 2026-12-18; supplier originals and approved images from the client
 * repository, C:\projects\william-store\products). Facts come from that repository (docs/STATE.md,
 * docs/coworking/README.md, docs/brand/BRAND_GUIDELINES.md). The client agreement allows showing
 * the project in this portfolio; the client is not named and no prices or results are claimed.
 * Style rule: no em or en dashes.
 */

const A = '/assets/oakenmile';

export const oakAssets = {
  siteHome: `${A}/site-home.webp`,
  siteProduct: `${A}/site-product.webp`,
  siteCollection: `${A}/site-collection.webp`,
  siteMobile: `${A}/site-mobile.webp`,
  wordmarks: [
    { src: `${A}/logos/wordmark-pine.webp`, bg: 'linen' as const, alt: 'Oakenmile wordmark, Pine Green on Warm Linen' },
    { src: `${A}/logos/wordmark-linen.webp`, bg: 'pine' as const, alt: 'Oakenmile wordmark, Warm Linen on Pine Green' },
  ],
  monograms: [
    { src: `${A}/logos/monogram-pine.webp`, alt: 'Oakenmile ring monogram, Pine Green' },
    { src: `${A}/logos/monogram-linen.webp`, alt: 'Oakenmile ring monogram, Warm Linen' },
    { src: `${A}/logos/monogram-oak.webp`, alt: 'Oakenmile ring monogram, Deep Oak' },
  ],
  palette: [
    { name: 'Pine Green', hex: '#1F352E' },
    { name: 'Warm Linen', hex: '#F4EFE6' },
    { name: 'Light Stone', hex: '#E6DFD3' },
    { name: 'Graphite', hex: '#2D3134' },
    { name: 'Honey Oak', hex: '#B8844A' },
    { name: 'Deep Oak', hex: '#7A5428' },
  ],
  pairs: [
    { key: 'big-dog-car-kit', name: 'Folding Dog Car Ramp' },
    { key: 'car-ramp-kit', name: 'Tri-Fold Dog Car Ramp' },
    { key: 'large-dog-stroller', name: 'Large Dog Stroller' },
    { key: 'car-and-couch-ramp-set', name: 'Bed and Couch Dog Ramp' },
    { key: 'couch-kit', name: 'Bed and Couch Ramp, second view' },
    { key: 'tri-fold-back-seat-kit', name: 'Back Seat Cover' },
  ].map((p) => ({ ...p, before: `${A}/pairs/${p.key}-before.webp`, after: `${A}/pairs/${p.key}-after.webp` })),
  products: [
    ['tri-fold-dog-car-ramp-60-inch', '60 Inch Tri-Fold Ramp'],
    ['folding-dog-car-ramp-71-inch', '71 Inch Folding Ramp'],
    ['bed-and-couch-dog-ramp', 'Bed and Couch Ramp'],
    ['large-dog-stroller', 'Large Dog Stroller'],
    ['human-size-dog-bed', 'Human Size Dog Bed'],
    ['dog-seat-belts-2-pack', 'Dog Seat Belts, Set of 2'],
    ['plush-seat-throw', 'Plush Seat Throw'],
    ['home-rest-kit', 'Home Rest Kit'],
    ['big-dog-car-kit', 'Big Dog Car Kit'],
    ['car-ramp-kit', 'Car Ramp Kit'],
    ['xl-car-ramp-kit', 'XL Car Ramp Kit'],
    ['car-and-couch-ramp-set', 'Car and Couch Ramp Set'],
    ['couch-kit', 'Couch Kit'],
    ['tri-fold-back-seat-kit', 'Tri-Fold Back Seat Kit'],
    ['xl-ramp-back-seat-kit', 'XL Ramp and Back Seat Kit'],
  ].map(([key, name]) => ({ key, name, src: `${A}/products/${key}.webp` })),
};

type Step = { title: string; text: string };

type OakCopy = {
  meta: { title: string; description: string };
  eyebrow: string;
  title: string;
  lead: string;
  ctaStore: string;
  ctaHow: string;
  facts: { label: string; value: string }[];
  homeCaption: string;
  challenge: { eyebrow: string; title: string; paragraphs: string[]; timeline: Step[] };
  agents: { eyebrow: string; title: string; lead: string; steps: Step[] };
  brand: {
    eyebrow: string;
    title: string;
    lead: string;
    logos: string;
    palette: string;
    typography: string;
    serifNote: string;
    sansNote: string;
    voice: string;
    voiceDo: string;
    voiceDont: string;
  };
  art: { eyebrow: string; title: string; lead: string; before: string; after: string; compareAria: string };
  catalog: { eyebrow: string; title: string; lead: string };
  store: { eyebrow: string; title: string; lead: string; product: string; collection: string; mobile: string };
  built: { eyebrow: string; title: string; groups: { title: string; items: string[] }[] };
  cta: { title: string; text: string; store: string; back: string };
};

export const oakCopy: Record<Locale, OakCopy> = {
  pt: {
    meta: {
      title: 'Case Oakenmile: loja para cliente nos EUA, feita com agentes de IA',
      description:
        'Como a Oakenmile foi entregue em cerca de cinco semanas: nicho, marca, 15 produtos com imagens editoriais, loja Shopify em dólar e Google Shopping, construídos por agentes de IA com revisão e aprovação humana em cada passo.',
    },
    eyebrow: 'Case · E-commerce para cliente, construído com agentes de IA',
    title: 'Oakenmile: uma loja para cães grandes, do nicho aos anúncios em cinco semanas.',
    lead:
      'Um cliente queria vender nos Estados Unidos sem ter marca, produto nem loja. Entreguei tudo: nicho, nome e identidade, 15 produtos com fornecedores nos EUA, fotos editoriais, loja Shopify em dólar, Merchant Center e campanha no Google Shopping. O trabalho foi feito por agentes de IA em paralelo, e nada chegou à loja no ar sem um dry run, um backup e a minha aprovação.',
    ctaStore: 'Ver a loja no ar',
    ctaHow: 'Ver como foi feita',
    facts: [
      { label: 'Mercado', value: 'Estados Unidos, em USD' },
      { label: 'Nicho', value: 'Cães grandes e idosos, carro e casa' },
      { label: 'Catálogo', value: '15 produtos, 8 deles kits' },
      { label: 'Entrega', value: 'Cerca de cinco semanas, aprovada em dez/2026' },
    ],
    homeCaption: 'A página inicial da loja. Role dentro da janela para ver a página inteira.',
    challenge: {
      eyebrow: 'O desafio',
      title: 'Começar do zero, com prazo curto, sem errar numa loja de verdade.',
      paragraphs: [
        'O cliente chegou sem nicho definido. Ele precisava de uma loja que vendesse em dólar para os Estados Unidos, com produtos que fizessem sentido para anúncio, fornecedores com estoque nos EUA e uma marca que não parecesse mais um dropshipping genérico.',
        'Eu já tinha construído a minha própria loja, a Miau Atelier. Aqui o desafio era repetir aquilo para outra pessoa, mais rápido e com menos erros: transformar o que deu certo e o que deu errado lá numa definição de pronto testável, e colocar agentes de IA para trabalhar nela sem perder o controle sobre uma loja real, com dinheiro e dados do cliente.',
      ],
      timeline: [
        { title: 'Kit e estado-alvo (12/11)', text: 'Repositório com as regras dos agentes, um estado-alvo com itens testáveis derivado da Miau Atelier, plano e uma fila de 67 tarefas.' },
        { title: 'Nicho (13 a 22/11)', text: 'Seis agentes debateram nichos em mesas-redondas escritas, com dados de fornecedor conferidos. O cliente escolheu cães grandes e idosos, carro e casa.' },
        { title: 'Marca (fim de novembro)', text: 'Nome Oakenmile, paleta, Bitter e Figtree, logotipo vetorizado por script e voz da marca, aprovados pelo cliente.' },
        { title: 'Catálogo e loja (2 a 7/12)', text: '15 produtos da CJ e do AliExpress (via DSers), 8 kits, três imagens editoriais por produto, loja aberta e pagamento testado na Stripe.' },
        { title: 'Anúncios e entrega (9 a 18/12)', text: 'Merchant Center com os 15 produtos aprovados, campanha de Shopping montada, manual e revisão final em português. Aprovado pelo cliente e campanha ligada em 18/12.' },
      ],
    },
    agents: {
      eyebrow: 'Como foi feita',
      title: 'Agentes de IA fazendo o trabalho, com uma pessoa no controle do risco',
      lead:
        'O método veio de um piloto anterior em que agentes reescreveram uma plataforma legada em nove dias. Numa loja, o que se compartilha não é só código: é uma loja no ar. Então as regras ficaram mais rígidas.',
      steps: [
        { title: 'Uma fonte de instruções', text: 'Um AGENTS.md lido por todos os agentes (Claude Code, Kimi, Antigravity, Codex), um estado-alvo testável e uma fila de tarefas com ferramenta de linha de comando.' },
        { title: 'Duas estações, várias pistas', text: 'Um computador com o agente gerente e integrador, outro com construtores e um revisor independente. Eles só conversam pelo git, cada pista na sua worktree.' },
        { title: 'Tarefa reservada, recurso exclusivo', text: 'Uma tarefa, um branch, arquivos exclusivos. Toda entrega passa por revisão escrita antes de entrar na main.' },
        { title: 'Um só escritor da loja', text: 'Só o integrador mexe na loja no ar, por change sets na Admin GraphQL com dry run, backup e a minha aprovação antes de aplicar.' },
        { title: 'Decisões do cliente com recomendação', text: 'Nicho, nome, logotipo e revisão final foram para o cliente em português, sempre com uma recomendação e os dados por trás dela.' },
        { title: 'Passos sensíveis ficam com pessoas', text: 'Agentes não criam contas, não digitam senhas e não pagam nada. Eles escrevem o passo a passo e eu ou o cliente executamos.' },
      ],
    },
    brand: {
      eyebrow: 'Brand reference',
      title: 'Sized for big dogs, from couch to cargo.',
      lead:
        'Uma marca adulta e direta para quem cuida de um cachorro grande ou idoso: verde pinho, linho e carvalho, letras com serifa grossa e medidas antes de adjetivos. Feita para não lembrar a Miau Atelier em nada: outra paleta, outras fontes, outra voz.',
      logos: 'Logotipo e monograma',
      palette: 'Paleta',
      typography: 'Tipografia',
      serifNote: 'Bitter · títulos e logotipo',
      sansNote: 'Figtree · interface e texto',
      voice: 'Voz',
      voiceDo: 'Fits dogs up to 130 lb. The ramp is 70 in long and folds to 35 in.',
      voiceDont: 'Sem trocadilhos de pet, sem promessas de saúde, sem contagem regressiva falsa.',
    },
    art: {
      eyebrow: 'Imagens com IA',
      title: 'Da foto do fornecedor a uma luz só para o catálogo inteiro',
      lead:
        'Cada foto do fornecedor foi editada para o catálogo ter uma luz e uma paleta, com o produto exatamente como ele é: forma, proporções, material, cor, peças e cada número das imagens de medidas. São 45 imagens de produto e 8 de kits, cada uma registrada com a origem, o prompt e o arquivo aprovado. Arraste para comparar.',
      before: 'Fornecedor',
      after: 'Oakenmile',
      compareAria: 'Comparar antes e depois',
    },
    catalog: {
      eyebrow: 'O catálogo',
      title: 'Quinze produtos para levar e acomodar cachorros grandes',
      lead: 'Rampas, cintos, capas de banco, cama tamanho humano, carrinho e manta, mais oito kits que juntam o que costuma ser comprado junto.',
    },
    store: {
      eyebrow: 'A loja',
      title: 'Medir antes de comprar',
      lead: 'Tema Dawn com os esquemas de cor da marca, guia de tamanho, frete grátis nos EUA e políticas claras. A página de produto põe as medidas do fabricante e a ajuda de uma pessoa real antes do botão de compra.',
      product: 'Página de produto',
      collection: 'Coleção Car and travel',
      mobile: 'Loja no celular',
    },
    built: {
      eyebrow: 'O que foi entregue',
      title: 'Uma loja pronta para vender, não só uma vitrine',
      groups: [
        { title: 'Loja Shopify', items: ['Tema Dawn com a identidade da marca e esquemas de cor com contraste AA', 'Guia de tamanho e coleções por onde o cachorro vai', 'Checkout com cartão pela Stripe, Apple Pay e PayPal, em dólar', 'Avaliações só do produto idêntico do fornecedor, sem edição'] },
        { title: 'Fornecedores e operação', items: ['CJ e AliExpress via DSers, com custo e estoque conferidos só lá', 'Política de preço com margem alvo e piso por pedido', 'Manual da loja em português para o cliente operar sozinho', 'Acompanhamento semanal automatizado, só leitura'] },
        { title: 'Anúncios', items: ['Google Merchant Center com os 15 produtos aprovados', 'Campanha de Shopping padrão com lance por produto e o resto excluído', 'Ponto de equilíbrio e regras de leitura documentados', 'Identidade da empresa e modelo de negócio publicados para o Google'] },
      ],
    },
    cta: {
      title: 'Quer uma loja assim, rápida e sem atalhos?',
      text: 'Do nicho aos anúncios, com a marca, as fotos e a operação prontas para você tocar. Me chama e conta o que você quer vender.',
      store: 'Visitar a Oakenmile',
      back: 'Voltar ao início',
    },
  },
  en: {
    meta: {
      title: 'Oakenmile case: a US store for a client, built with AI agents',
      description:
        'How Oakenmile was delivered in about five weeks: niche, brand, 15 products with editorial imagery, a USD Shopify store and Google Shopping, built by AI agents with human review and approval at every step.',
    },
    eyebrow: 'Case · Client e-commerce, built with AI agents',
    title: 'Oakenmile: a store for big dogs, from niche to ads in five weeks.',
    lead:
      'A client wanted to sell in the United States with no brand, no products and no store. I delivered all of it: niche, name and identity, 15 products from US warehouses, editorial imagery, a Shopify store in USD, Merchant Center and a Google Shopping campaign. AI agents did the work in parallel, and nothing reached the live store without a dry run, a backup and my approval.',
    ctaStore: 'Visit the live store',
    ctaHow: 'See how it was built',
    facts: [
      { label: 'Market', value: 'United States, in USD' },
      { label: 'Niche', value: 'Big and senior dogs, car and home' },
      { label: 'Catalog', value: '15 products, 8 of them kits' },
      { label: 'Delivery', value: 'About five weeks, approved Dec 2026' },
    ],
    homeCaption: 'The store’s homepage. Scroll inside the window to see the full page.',
    challenge: {
      eyebrow: 'The challenge',
      title: 'Start from nothing, on a short deadline, without mistakes on a real store.',
      paragraphs: [
        'The client came without a niche. They needed a store selling in USD to the United States, with products that make sense to advertise, suppliers with US stock and a brand that does not look like one more generic dropshipping shop.',
        'I had already built my own store, Miau Atelier. The challenge here was to do it again for someone else, faster and with fewer mistakes: turn what worked and what went wrong there into a testable definition of done, and put AI agents to work on it without losing control over a real store with the client’s money and data.',
      ],
      timeline: [
        { title: 'Kit and target state (Nov 12)', text: 'A repository with the agents’ rules, a target state of testable items derived from Miau Atelier, a plan and a queue of 67 tasks.' },
        { title: 'Niche (Nov 13 to 22)', text: 'Six agents debated niches in written roundtables, with supplier data checked. The client chose big and senior dogs, car and home.' },
        { title: 'Brand (late November)', text: 'The Oakenmile name, palette, Bitter and Figtree, a logo outlined by script and a brand voice, approved by the client.' },
        { title: 'Catalog and store (Dec 2 to 7)', text: '15 products from CJ and AliExpress (through DSers), 8 kits, three editorial images per product, the store opened and a Stripe test payment.' },
        { title: 'Ads and handover (Dec 9 to 18)', text: 'Merchant Center with all 15 products approved, a Shopping campaign built, a store manual and final review in Portuguese. Approved by the client and the campaign turned on on Dec 18.' },
      ],
    },
    agents: {
      eyebrow: 'How it was built',
      title: 'AI agents doing the work, with a person in charge of the risk',
      lead:
        'The method came from an earlier pilot where agents rewrote a legacy platform in nine days. In a store build the shared thing is not only code, it is a live store. So the rules got stricter.',
      steps: [
        { title: 'One source of instructions', text: 'An AGENTS.md read by every agent (Claude Code, Kimi, Antigravity, Codex), a testable target state and a task queue with a command line tool.' },
        { title: 'Two stations, several lanes', text: 'One computer runs the manager and integrator agent, another runs builders and an independent reviewer. They only talk through git, each lane in its own worktree.' },
        { title: 'Reserved tasks, exclusive files', text: 'One task, one branch, exclusive resources. Every handoff gets a written review before it reaches main.' },
        { title: 'One writer for the live store', text: 'Only the integrator touches the live store, through Admin GraphQL change sets with a dry run, a backup and my approval before they apply.' },
        { title: 'Client decisions with a recommendation', text: 'Niche, name, logo and the final review went to the client in Portuguese, always with a recommendation and the data behind it.' },
        { title: 'Sensitive steps stay with people', text: 'Agents do not create accounts, type passwords or pay for anything. They write the step by step, and the client or I do it.' },
      ],
    },
    brand: {
      eyebrow: 'Brand reference',
      title: 'Sized for big dogs, from couch to cargo.',
      lead:
        'An adult, direct brand for people who care for a big or senior dog: pine green, linen and oak, a sturdy slab serif and measurements before adjectives. Built to share nothing with Miau Atelier: another palette, other fonts, another voice.',
      logos: 'Wordmark and monogram',
      palette: 'Palette',
      typography: 'Typography',
      serifNote: 'Bitter · headings and wordmark',
      sansNote: 'Figtree · interface and body text',
      voice: 'Voice',
      voiceDo: 'Fits dogs up to 130 lb. The ramp is 70 in long and folds to 35 in.',
      voiceDont: 'No pet puns, no health claims, no fake countdowns.',
    },
    art: {
      eyebrow: 'AI imagery',
      title: 'From supplier photos to one light for the whole catalog',
      lead:
        'Every supplier photo was edited so the catalog has one light and one palette, while the product stays exactly as it is: shape, proportions, material, color, parts and every number on a dimensions image. 45 product images and 8 kit images, each recorded with its source, prompt and approved file. Drag to compare.',
      before: 'Supplier',
      after: 'Oakenmile',
      compareAria: 'Compare before and after',
    },
    catalog: {
      eyebrow: 'The catalog',
      title: 'Fifteen products to carry and rest big dogs',
      lead: 'Ramps, seat belts, back seat covers, a human size bed, a stroller and a seat throw, plus eight kits that bundle what people tend to buy together.',
    },
    store: {
      eyebrow: 'The store',
      title: 'Measure before you buy',
      lead: 'A Dawn theme with the brand’s color schemes, a size guide, free US shipping and plain policies. The product page puts the manufacturer’s dimensions and help from a real person before the buy button.',
      product: 'Product page',
      collection: 'Car and travel collection',
      mobile: 'The store on a phone',
    },
    built: {
      eyebrow: 'What was delivered',
      title: 'A store ready to sell, not just a storefront',
      groups: [
        { title: 'Shopify store', items: ['Dawn theme in the brand identity, with AA contrast color schemes', 'A size guide and collections by where the dog goes', 'Card checkout through Stripe, Apple Pay and PayPal, in USD', 'Reviews only from the identical supplier product, unedited'] },
        { title: 'Suppliers and operations', items: ['CJ and AliExpress through DSers, with cost and stock checked only there', 'A pricing policy with a margin target and a floor per order', 'A store manual in Portuguese so the client can run it alone', 'An automated weekly check that only reads'] },
        { title: 'Ads', items: ['Google Merchant Center with all 15 products approved', 'A Standard Shopping campaign with bids per product and everything else excluded', 'Break-even point and reading rules documented', 'Business identity and business model published for Google'] },
      ],
    },
    cta: {
      title: 'Want a store like this, fast and without shortcuts?',
      text: 'From niche to ads, with the brand, the imagery and the operations ready for you to run. Get in touch and tell me what you want to sell.',
      store: 'Visit Oakenmile',
      back: 'Back to home',
    },
  },
};
