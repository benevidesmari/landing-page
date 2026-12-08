# Francisca Benevides · Psicóloga

Site institucional da psicóloga Francisca Benevides (CRP 06/166808), feito em HTML, CSS e JavaScript puros, sem etapa de build.

## Estrutura

```
index.html            página única
css/styles.css        estilos (cores e tipografia nas variáveis do :root)
js/main.js            menu mobile, formulário de depoimento e ano do rodapé
js/depoimentos.js     lista de depoimentos aprovados exibidos no site
assets/               logos (lilás e preto) e pasta img/ para as fotos
```

## Como visualizar

Abra o `index.html` no navegador, ou use a extensão Live Server do VS Code.

## Pendências

- **Fotos:** colocar em `assets/img/` e trocar o placeholder da seção "Quem sou" (há um comentário no HTML indicando onde).
- **Depoimentos:** adicionar os aprovados em `js/depoimentos.js`.
- **Formulário:** criar um formulário no Formspree e colar a URL em `FORM_ENDPOINT` (`js/main.js`). Enquanto estiver vazio, o envio abre o e-mail do paciente já preenchido.
