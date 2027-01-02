# Francisca Benevides · Psicóloga

Site da psicóloga Francisca Benevides (CRP 06/166808), feito em **Next.js** (App Router) com **React**, **TypeScript** e **Tailwind CSS**, com foco em SEO.

## Como rodar

Requisito: [Node.js](https://nodejs.org) 20.9 ou mais recente.

```bash
npm install      # instala as dependências (só na primeira vez)
npm run dev      # abre em http://localhost:3000 e atualiza a cada alteração
```

Para abrir pelo celular na mesma rede, use o IP do computador (por exemplo `http://192.168.1.42:3000`). Esse IP precisa estar em `allowedDevOrigins`, no `next.config.ts`; sem isso, a página abre mas os botões e animações não funcionam.

Outros comandos:

```bash
npm run build      # gera a versão de produção (o que vai para o ar)
npm run start      # roda a versão de produção localmente, depois do build
npm run lint       # procura problemas no código
npm run typecheck  # confere os tipos do TypeScript
```

## Estrutura

```
src/
├── app/                      Rotas e arquivos especiais do Next.js
│   ├── layout.tsx            HTML base, fontes, metadados de SEO e dados estruturados
│   ├── page.tsx              Página inicial (monta as seções)
│   ├── not-found.tsx         Página de erro 404
│   ├── globals.css           Tema do Tailwind (cores, fontes, tamanhos) e estilos base
│   ├── sitemap.ts            Gera o /sitemap.xml
│   ├── robots.ts             Gera o /robots.txt
│   ├── manifest.ts           Gera o /manifest.webmanifest
│   ├── icon.svg              Ícone da aba do navegador
│   ├── apple-icon.png        Ícone para a tela inicial do iPhone
│   └── opengraph-image.jpg   Imagem que aparece ao compartilhar o link (WhatsApp, redes sociais)
├── components/
│   ├── layout/               Partes fixas de toda página: Header, Footer, SkipLink
│   ├── sections/             Uma pasta por seção da página inicial, na ordem em que aparecem
│   │   ├── hero/             Banner do topo
│   │   ├── about/            "Quem sou", números da Zenklub e vídeo de apresentação
│   │   ├── pause/            Pausa para respirar
│   │   ├── approach/         A TCC: reformulação de pensamentos, triângulo e etapas
│   │   ├── services/         Com o que posso ajudar
│   │   ├── testimonials/     Depoimentos
│   │   ├── education/        Formação em forma de estante
│   │   ├── faq/              Perguntas frequentes em formato de conversa
│   │   └── contact/          Contato e "monte sua primeira mensagem"
│   ├── decor/                Borboleta e a linha que percorre a página (só decoração)
│   ├── seo/                  JsonLd (dados estruturados para o Google)
│   └── ui/                   Peças pequenas reutilizáveis: ícones, contador, animações de entrada
├── hooks/                    useReveal (animar ao entrar na tela) e useCountUp (contador)
├── content/                  Textos e listas do site: serviços, TCC, formação, depoimentos, perguntas, mensagens, menu
├── config/site.ts            Dados centrais: nome, CRP, contato, título e descrição para o Google
├── lib/                      Funções auxiliares (link do WhatsApp, dados estruturados)
└── assets/
    ├── brand/                Logos
    └── images/               Fotos e banner
```

**Para mudar um texto, um curso ou um depoimento**, edite o arquivo correspondente em `src/content/`. Para mudar telefone, e-mail, título ou descrição do Google, edite `src/config/site.ts`.

## SEO: o que já está feito

- **HTML pronto no servidor:** o Google recebe a página completa, sem precisar executar JavaScript.
- **Metadados:** título e descrição no tamanho que o Google exibe, URL canônica, Open Graph e Twitter Card com imagem de compartilhamento.
- **Dados estruturados (schema.org):** `Person` (a psicóloga, com o CRP como credencial), `ProfessionalService` (os atendimentos online), `WebSite`, `FAQPage` (perguntas frequentes) e `VideoObject` (vídeo de apresentação).
- **Palavra-chave "online":** título, descrição e texto de apresentação citam o atendimento online, que é como as pessoas buscam ("psicóloga online", "terapia online").
- **sitemap.xml e robots.txt** gerados automaticamente.
- **Pré-visualizações fora do Google:** deploys de teste da Netlify recebem `noindex`, para não competirem com o site oficial.
- **Desempenho (Core Web Vitals):** imagens otimizadas pelo `next/image` (AVIF/WebP, tamanhos por tela), foto do topo carregada com prioridade e fontes servidas pelo próprio site com `next/font`.
- **Segurança:** cabeçalhos HTTP em todas as páginas (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), configurados no `next.config.ts`.
- **Privacidade:** sem cookies nem rastreamento. O vídeo usa o YouTube sem cookies e só carrega quando a pessoa clica em play.
- **Semântica e acessibilidade:** um único `h1`, títulos em ordem, textos alternativos nas imagens, atalho "Pular para o conteúdo" e menu acessível por teclado.

As notas da Zenklub **não** foram marcadas como estrelas nos dados estruturados de propósito: o Google não aceita avaliações de terceiros ou da própria empresa nesse formato e pode aplicar penalidade.

## Publicar na Netlify

O site fica hospedado na [Netlify](https://www.netlify.com), no plano gratuito, que permite uso comercial. (O plano gratuito da Vercel é só para projetos pessoais e não comerciais.)

1. Crie uma conta em [netlify.com](https://app.netlify.com/signup) entrando com o GitHub.
2. Clique em **Add new site > Import an existing project**, escolha **GitHub** e o repositório `landing-page`.
3. Confira se a branch é `main`. O resto vem do `netlify.toml`. Clique em **Deploy**.

A partir daí, cada `git push` na `main` atualiza o site, e cada Pull Request ganha um link de pré-visualização.

**Pré-visualizações fora do Google:** deploys de teste (Pull Requests e outras branches) recebem `noindex` e um `robots.txt` que bloqueia tudo, para não competirem com o site oficial. Isso é decidido pela variável `CONTEXT`, que a Netlify preenche sozinha.

### Quando tiver domínio

1. Registre o domínio no [Registro.br](https://registro.br), de preferência no CPF da profissional.
2. Na Netlify, em **Domain management > Add a domain**, adicione o domínio e siga as instruções de DNS que aparecem lá (configuradas no painel do Registro.br).
3. Em **Site configuration > Environment variables**, crie `NEXT_PUBLIC_SITE_URL` com o endereço completo, por exemplo `https://psicofran.com.br`.
4. Faça um novo deploy (**Deploys > Trigger deploy**).

Sem essa variável, o site usa o endereço principal configurado na Netlify.

### Depois de publicar

1. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie o endereço do `sitemap.xml`.
2. Crie o [Perfil da Empresa no Google](https://www.google.com/business/) como atendimento online (sem endereço público).
3. Confira os dados estruturados no [Teste de pesquisa aprimorada](https://search.google.com/test/rich-results).

## Próximos passos para ranquear

- **Google Search Console:** cadastrar o site e enviar o sitemap (`/sitemap.xml`). É o que faz o Google descobrir e acompanhar o site.
- **Perfil da Empresa no Google (Google Business Profile):** é o que mais pesa para aparecer em buscas como "psicóloga perto de mim" e no Google Maps. As avaliações do Google entram por aí.
- **Domínio próprio:** ajuda na confiança e no ranqueamento a longo prazo.
