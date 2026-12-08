# Francisca Benevides · Psicóloga

Site institucional da psicóloga Francisca Benevides (CRP 06/166808), feito em HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

```
index.html             página única
css/styles.css         estilos (cores e tipografia nas variáveis do :root)
js/main.js             menu mobile e ano do rodapé
js/avaliacoes.js       avaliações com estrelas (envio e exibição via Supabase)
js/depoimentos.js      depoimentos trazidos de outras plataformas (ex.: Zenklub)
supabase/schema.sql    tabela e regras de segurança das avaliações
assets/                logos (lilás e preto) e pasta img/ para as fotos
```

## Como visualizar

Abra o `index.html` no navegador, ou use a extensão Live Server do VS Code.

## Configurar as avaliações (Supabase)

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e um projeto novo.
2. No menu **SQL Editor**, cole todo o conteúdo de `supabase/schema.sql` e clique em **Run**.
3. Em **Project Settings > API**, copie a **Project URL** e a chave pública (**publishable** ou **anon**).
4. Cole as duas no topo de `js/avaliacoes.js`, em `SUPABASE_URL` e `SUPABASE_KEY`.

A chave pública pode ficar no código. As regras do banco só deixam os visitantes enviar avaliações pendentes e ler as que já foram aprovadas. Eles não conseguem aprovar, editar nem apagar nada.

### Aprovar uma avaliação

1. No Supabase, abra **Table Editor > avaliacoes**.
2. Leia a avaliação e mude a coluna `aprovado` para `true`.
3. Ela aparece no site na próxima vez que a página for carregada.

Para recusar, apague a linha.

## Pendências

- **Fotos:** colocar em `assets/img/` e trocar o placeholder da seção "Quem sou" (há um comentário no HTML indicando onde).
- **Depoimentos da Zenklub:** adicionar em `js/depoimentos.js`.
