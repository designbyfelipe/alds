#!/usr/bin/env node
/**
 * Builds the static Brazilian Portuguese page at /pt/ from the English
 * index.html and the shared translation catalogue.
 *
 * This is a tiny content build, not a framework. Run from the repository root:
 *   node scripts/build-pt.mjs
 *
 * The generated page shares CSS, JS and image assets with the English page.
 * Re-run after editing visible English copy or scripts/translations.json.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const translations = JSON.parse(fs.readFileSync(path.join(root, 'scripts/translations.json'), 'utf8'));
const pt = translations.pt;

const SITE = 'https://designbyfelipe.github.io/alds';
const TITLE = 'ALD’S — Alex Vinicius | Música, Arte e Experiências de Escuta';
const DESCRIPTION = 'ALD’S é o projeto do artista brasileiro Alex Vinicius: música instrumental, performance ao vivo, experiências de escuta e trabalhos audiovisuais. Aberto a festivais, teatros e colaborações culturais.';
const SOCIAL_DESCRIPTION = 'Música instrumental, performance ao vivo, experiências de escuta e trabalhos audiovisuais do artista brasileiro Alex Vinicius. Aberto a festivais, teatros, galerias, instituições culturais e colaborações.';
const IMAGE_ALT = 'Alex Vinicius se apresentando como ALD’S sob luz verde de palco';

const IMAGE_ALT_PT = {
  'Alex Vinicius performing as ALD’S on guitar, silhouetted in green stage light': 'Alex Vinicius se apresentando como ALD’S na guitarra, em silhueta sob a luz verde do palco',
  'Alex Vinicius performing live with guitar and keyboards beneath a dome crossed by blue light beams': 'Alex Vinicius ao vivo com guitarra e teclados sob uma cúpula atravessada por feixes de luz azul',
  'Alex Vinicius playing guitar and keyboard for a seated audience in an intimate room': 'Alex Vinicius tocando guitarra e teclado para uma plateia sentada em uma sala íntima',
  'Alex Vinicius playing guitar beside dried plants in a warm-lit gallery space': 'Alex Vinicius tocando guitarra ao lado de plantas secas em uma galeria de luz quente',
  'North American Tour 2026 poster with dates across the USA': 'Cartaz da North American Tour 2026 com datas nos EUA',
  'European Tour 2026 poster with dates across Europe': 'Cartaz da European Tour 2026 com datas na Europa',
  'Tour 2025 poster for selected dates in Brazil': 'Cartaz da Tour 2025 com datas selecionadas no Brasil',
  '2022 tour map listing cities across Brazil and Europe': 'Mapa da turnê de 2022 com cidades no Brasil e na Europa',
  'The Beginning Of All This album artwork': 'Capa do álbum The Beginning Of All This',
  'Alex Vinicius at a grand piano in a dim chapel, with LOST SOUL in yellow lettering': 'Alex Vinicius ao piano em uma capela escura, com o título LOST SOUL em amarelo',
  'A dog sleeping on a concrete pier beside blue water in the 3060 [OVER FEAR] video': 'Um cachorro dormindo em um cais de concreto ao lado da água azul no vídeo 3060 [OVER FEAR]',
  'Misty forested mountain with a figure in a hat in the foreground of the NINHO video': 'Montanha coberta por floresta e neblina, com uma figura de chapéu em primeiro plano no vídeo NINHO',
  'Black-and-white silhouette of a figure in a hat before arched windows in the SAL visualizer': 'Silhueta em preto e branco de uma figura de chapéu diante de janelas em arco no visualizer SAL',
  'Alex Vinicius playing guitar at a keyboard rig under blue light at Jack Daniel’s Art Sessions': 'Alex Vinicius tocando guitarra em uma mesa de teclados sob luz azul no Jack Daniel’s Art Sessions',
  'Portrait of Alex Vinicius wearing a hat and patterned jacket': 'Retrato de Alex Vinicius usando chapéu e jaqueta estampada'
};

const PLACEHOLDER_PT = {
  'ALDS LIVE 14 — HERO PHOTOGRAPH': 'ALDS LIVE 14 — FOTOGRAFIA PRINCIPAL',
  'ALDS LIVE 07 — LIVE PERFORMANCE': 'ALDS LIVE 07 — PERFORMANCE AO VIVO',
  'ALDS LIVE 05 — LISTENING EXPERIENCE': 'ALDS LIVE 05 — EXPERIÊNCIA DE ESCUTA',
  'ALDS LIVE 16 — ART & CULTURAL CONTEXT': 'ALDS LIVE 16 — ARTE E CONTEXTO CULTURAL',
  'ALBUM ARTWORK — THE BEGINNING OF ALL THIS': 'CAPA DO ÁLBUM — THE BEGINNING OF ALL THIS',
  'LOST SOUL — OFFICIAL VIDEO': 'LOST SOUL — VÍDEO OFICIAL',
  '3060 [OVER FEAR] — OFFICIAL VIDEO': '3060 [OVER FEAR] — VÍDEO OFICIAL',
  'NINHO — OFFICIAL VIDEO': 'NINHO — VÍDEO OFICIAL',
  'SAL — OFFICIAL VISUALIZER': 'SAL — VISUALIZER OFICIAL',
  'ALDS PROMO — ALEX VINICIUS PORTRAIT': 'ALDS PROMO — RETRATO DE ALEX VINICIUS'
};

const escapeText = value => value.replace(/&(?!(?:amp|lt|gt|quot|#\d+|#x[\da-f]+);)/gi, '&amp;');
const escapeAttr = value => escapeText(value).replace(/"/g, '&quot;');
const escapeRegExp = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE}/#website`,
      url: `${SITE}/`,
      name: 'ALD’S',
      description: 'Site oficial de ALD’S, projeto artístico do brasileiro Alex Vinicius: música instrumental, performance ao vivo, experiências de escuta e trabalhos audiovisuais.',
      inLanguage: ['en', 'pt-BR'],
      publisher: { '@id': `${SITE}/#alex-vinicius` }
    },
    {
      '@type': 'Person',
      '@id': `${SITE}/#alex-vinicius`,
      name: 'Alex Vinicius',
      url: `${SITE}/`,
      description: 'Artista brasileiro e criador de ALD’S, atuando entre música instrumental, performance ao vivo, experiências de escuta e trabalhos audiovisuais.',
      knowsAbout: ['Música instrumental', 'Performance ao vivo', 'Experiências de escuta', 'Trabalhos audiovisuais', 'Teatro'],
      sameAs: [
        'https://www.instagram.com/aldsisreal/',
        'https://www.youtube.com/@aldsisreal/'
      ]
    }
  ]
};

const ptHead = `  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#e9e4d8">

  <title>${escapeText(TITLE)}</title>
  <meta name="description" content="${escapeAttr(DESCRIPTION)}">
  <meta name="author" content="Alex Vinicius">
  <meta name="robots" content="index, follow, max-image-preview:large">

  <link rel="canonical" href="${SITE}/pt/">
  <link rel="alternate" hreflang="en" href="${SITE}/">
  <link rel="alternate" hreflang="pt-BR" href="${SITE}/pt/">
  <link rel="alternate" hreflang="x-default" href="${SITE}/">
  <link rel="sitemap" type="application/xml" href="${SITE}/sitemap.xml">

  <meta property="og:site_name" content="ALD’S">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${escapeAttr(TITLE)}">
  <meta property="og:description" content="${escapeAttr(SOCIAL_DESCRIPTION)}">
  <meta property="og:url" content="${SITE}/pt/">
  <meta property="og:locale" content="pt_BR">
  <meta property="og:locale:alternate" content="en_US">
  <meta property="og:image" content="${SITE}/assets/images/social/alds-social-1200x630.jpg">
  <meta property="og:image:type" content="image/jpeg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeAttr(IMAGE_ALT)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeAttr(TITLE)}">
  <meta name="twitter:description" content="${escapeAttr(SOCIAL_DESCRIPTION)}">
  <meta name="twitter:image" content="${SITE}/assets/images/social/alds-social-1200x630.jpg">
  <meta name="twitter:image:alt" content="${escapeAttr(IMAGE_ALT)}">

  <script>document.documentElement.classList.add('js');</script>
  <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%23121a1d'/%3E%3Ctext x='32' y='43' font-family='Georgia,serif' font-size='30' fill='%23e9e4d8' text-anchor='middle'%3EA%3C/text%3E%3C/svg%3E">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Oswald:wght@300;400;500&family=Playfair+Display:ital,wght@0,400;0,500;1,400;1,500&display=swap" rel="stylesheet">
  <link rel="preload" as="image" type="image/avif" href="../assets/images/optimized/alds-live-14-hero-1280.avif" imagesrcset="../assets/images/optimized/alds-live-14-hero-640.avif 640w, ../assets/images/optimized/alds-live-14-hero-960.avif 960w, ../assets/images/optimized/alds-live-14-hero-1280.avif 1280w" imagesizes="100vw" fetchpriority="high">
  <link rel="stylesheet" href="../assets/css/styles.css">

  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2).split('\n').map(line => '  ' + line).join('\n')}
  </script>`;

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');

// Visible copy.
for (const [key, value] of Object.entries(pt)) {
  const re = new RegExp(`<([a-z0-9]+)([^>]*\\bdata-i18n="${escapeRegExp(key)}"[^>]*)>[\\s\\S]*?</\\1>`, 'gi');
  html = html.replace(re, (_match, tag, attrs) => `<${tag}${attrs}>${escapeText(value)}</${tag}>`);
}

// Accessible names wired through data-i18n-aria.
for (const [key, value] of Object.entries(pt)) {
  const re = new RegExp(`<([a-z0-9]+)([^>]*\\bdata-i18n-aria="${escapeRegExp(key)}"[^>]*)>`, 'gi');
  html = html.replace(re, (_match, tag, attrs) => {
    const next = attrs.replace(/\baria-label="[^"]*"/, `aria-label="${escapeAttr(value)}"`);
    return `<${tag}${next}>`;
  });
}

// Page-level accessibility strings without translation keys.
html = html.replace('<html lang="en">', '<html lang="pt-BR">');
html = html.replace('<a class="skip-link" href="#main">Skip to content</a>', '<a class="skip-link" href="#main">Pular para o conteúdo</a>');
html = html.replace('aria-label="Main navigation"', 'aria-label="Navegação principal"');
html = html.replace('aria-label="Play Live fragment I"', 'aria-label="Reproduzir fragmento ao vivo I"');
html = html.replace('aria-label="Play Live fragment II"', 'aria-label="Reproduzir fragmento ao vivo II"');
html = html.replace('aria-label="Play Live fragment III"', 'aria-label="Reproduzir fragmento ao vivo III"');
html = html.replace(/aria-label="Open navigation"[^>]*data-label-open="Open navigation" data-label-close="Close navigation"/, 'aria-label="Abrir navegação" aria-expanded="false" aria-controls="navLinks" data-label-open="Abrir navegação" data-label-close="Fechar navegação"');

// Language switch: PT is current, EN points back to the English document.
html = html.replace(
  /<nav class="lang-switch" aria-label="Language">[\s\S]*?<\/nav>/,
  `<nav class="lang-switch" aria-label="Idioma">
          <a class="lang-btn" href="../" hreflang="en" lang="en" data-lang-link aria-label="EN — View the site in English">EN</a>
          <span aria-hidden="true">/</span>
          <span class="lang-btn" lang="pt-BR" aria-current="page">PT</span>
        </nav>`
);

// Image descriptions and failure placeholders.
for (const [from, to] of Object.entries(IMAGE_ALT_PT)) {
  html = html.replace(`alt="${escapeAttr(from)}"`, `alt="${escapeAttr(to)}"`);
}
for (const [from, to] of Object.entries(PLACEHOLDER_PT)) {
  html = html.replace(`data-placeholder="${escapeAttr(from)}"`, `data-placeholder="${escapeAttr(to)}"`);
}

// Replace the complete head with the Portuguese head.
html = html.replace(/<head>[\s\S]*?<\/head>/, `<head>\n${ptHead}\n</head>`);

// Relative assets resolve from /pt/.
html = html.replaceAll('="assets/', '="../assets/').replaceAll(', assets/', ', ../assets/');

const outDir = path.join(root, 'pt');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
console.log(`pt/index.html written (${Buffer.byteLength(html)} bytes)`);
