/*
  Depoimentos exibidos na seção "O que dizem os pacientes".

  Para adicionar um depoimento aprovado, inclua um objeto na lista:

    {
      texto: "Texto do depoimento, exatamente como o paciente escreveu.",
      autor: "M. S.",          // nome ou iniciais, como o paciente autorizou
      origem: "Zenklub"       // "Zenklub" ou "Site"
    },

  Só publique depoimentos reais e com autorização do paciente.
  Enquanto a lista estiver vazia, a seção mostra apenas a nota e o formulário.
*/
window.DEPOIMENTOS = [];
