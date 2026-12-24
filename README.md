# Pousada Rubi

Site em Next.js (App Router), TypeScript e Tailwind CSS.

    npm install
    npm run dev

## Onde editar

- `src/lib/site.ts`: telefones, endereço, links do Airbnb e do Booking, preços da roupa de cama e vídeos.
- `src/lib/fotos.ts` e `src/assets/fotos/`: galeria.
- `src/app/page.tsx`: textos e seções.

## Publicar na Vercel

Importe o repositório na Vercel (nenhuma configuração extra) ou rode `npx vercel`.

Enquanto `NEXT_PUBLIC_SITE_URL` estiver vazia, o site é uma demonstração e não aparece no Google.
Depois da aprovação da pousada, preencha a variável com o domínio definitivo
(ex.: `https://www.exemplo.com.br`) e publique de novo.

## Confirmar com a pousada

- WhatsApp da Julya: o site antigo mostra (12) 9 2005-1348, mas o link abre (33) 9 2005-1348.
- Apartamento 2: o link antigo do Airbnb não abre o anúncio.
- Suítes 7 e 9: as duas se chamam Esmeralda.
- Roupa de cama: a lista antiga dizia que está incluída; os avisos dizem que é cobrada à parte.
- Distância até a praia: o site antigo dizia 850 m e 830 m; o novo usa 850 m.
- Vídeos: ainda são carregados do Wix. Se a conta for encerrada, hospede-os em outro lugar (ex.: YouTube).
