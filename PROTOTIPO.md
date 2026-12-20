# Protótipo — Projeto 2

**Autor:** Fernando José  
**Instituição:** Universidade Estadual da Paraíba (UEPB)  
**Curso:** Ciência da Computação  
**Disciplina:** Programação Web  
**Atividade:** Semana 7 — React e Prototipação

## 1. O produto

O Moral Cell é um sistema de gerenciamento de assistência técnica de celulares que permite cadastrar e gerenciar clientes, aparelhos, técnicos e ordens de serviço.

Nesta etapa do Projeto 2, foi desenvolvida a interface de gerenciamento de clientes utilizando React, Vite e Bootstrap.

## 2. Telas do fluxo principal

1. Lista de clientes cadastrados.
2. Formulário de cadastro de cliente.
3. Lista atualizada com mensagem de sucesso.
4. Confirmação de remoção de cliente.

## 3. Os três problemas do Projeto 1 que este projeto resolve

| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| P3 | CPF e telefone sem formatação | H4 — Consistência e padrões | 2 | Aplicação de funções de formatação de CPF e telefone na apresentação dos dados. |
| P4 | Inconsistência nas mensagens de feedback | H4 — Consistência e padrões | 2 | Utilização de um componente compartilhado de avisos para mensagens de sucesso e erro, com recursos de acessibilidade. |
| P5 | Inconsistência na identificação da empresa | H4 — Consistência e padrões | 2 | Padronização do nome Moral Cell nas interfaces desenvolvidas, prevendo sua utilização nos futuros documentos do sistema. |

## 4. Wireframe e componentes

O planejamento da interface foi realizado inicialmente por meio de desenhos no papel, identificando os componentes, a organização visual, os estados da aplicação e as melhorias heurísticas.

### Wireframe no papel

![Wireframe no papel - Parte 1](docs/s7/wireframe.png)

![Wireframe no papel - Parte 2](docs/s7/wireframe2.png)

### Componentes React

- **App:** componente principal da aplicação.
- **Cabecalho:** identificação do sistema Moral Cell.
- **Aviso:** apresentação de mensagens de sucesso e erro.
- **FormCliente:** formulário de cadastro de clientes.
- **ListaClientes:** apresentação dos clientes cadastrados.
- **ItemCliente:** representação individual de cada cliente na tabela.

### Estado e onde ele mora

- **App:** lista de clientes e mensagens de feedback.
- **FormCliente:** nome, CPF, telefone e e-mail.

Os estados são gerenciados utilizando o hook `useState` do React.

Nesta etapa, os dados são armazenados na memória da aplicação, sem integração com o backend.

## 5. Protótipo no Figma

Foram desenvolvidas versões de baixa e alta fidelidade da interface utilizando o Figma, com auxílio de inteligência artificial e revisão das interações.

### Frames desenvolvidos

| Frame | Finalidade |
|---|---|
| Lista de clientes | Apresentar os registros cadastrados e o estado de sucesso. |
| Lista vazia | Orientar o usuário a cadastrar o primeiro cliente. |
| Carregamento | Informar que os dados estão sendo carregados. |
| Erro | Informar uma falha e permitir uma nova tentativa. |
| Confirmação de remoção | Prevenir exclusões acidentais. |

Os cinco frames principais possuem dimensões de 1440 × 1024 pixels.

### Recursos de design

- Auto Layout no formulário e na lista de clientes.
- Componentes reutilizáveis para botões e linhas da tabela.
- Estilos de cores: Primária, Erro e Sucesso.
- Estilos de texto: Título e Corpo.
- Wireframes digitais em tons de cinza.
- Padronização da identidade visual Moral Cell.
- Formatação brasileira de CPF e telefone.
- Mensagens visuais de feedback.

### Paleta de cores planejada

| Estilo | Cor |
|---|---|
| Primária | #17365B |
| Erro | #B91C1C |
| Sucesso | #166534 |
| Fundo | #F1F5F9 |
| Cartões | #FFFFFF |
| Texto | #1E293B |

A revisão assistida pelo agente do Figma informou uma relação mínima de contraste de 5,78:1 para textos comuns, superior ao requisito de 4,5:1.

### Navegação do protótipo

O protótipo possui interações para simular:

- Cadastro de clientes.
- Confirmação de remoção.
- Cancelamento de remoção.
- Atualização da lista de clientes.
- Apresentação de mensagens de sucesso.
- Recuperação de erros.
- Transição entre carregamento e sucesso.

As interações disponíveis foram testadas no modo de apresentação do Figma.

Por se tratar de um protótipo de interface, os campos de cadastro não possuem digitação real. O preenchimento e as operações são representados por simulações de navegação.

## 6. Desenvolvimento em React

A interface foi desenvolvida utilizando:

- React.
- Vite.
- Bootstrap.
- JavaScript.
- ESLint.
- HTML e CSS.

### Funcionalidades implementadas

- Listagem de clientes.
- Cadastro de clientes.
- Remoção de clientes.
- Confirmação antes da exclusão.
- Validação de campos obrigatórios.
- Verificação de CPF duplicado.
- Formatação de CPF e telefone.
- Mensagens de sucesso e erro.
- Estado de lista vazia.

## 7. Validação do código

Foram executados os seguintes comandos:

| Comando | Resultado |
|---|---|
| npm run lint | Concluído sem erros |
| npm run build | Concluído com sucesso |

O processo de build utilizando o Vite processou 24 módulos e foi concluído em 459 milissegundos.

## 8. Link do Figma

**Link do protótipo:** https://www.figma.com/design/iNd7Qzow5ABchcPgaMP0oR/Moral-Cell---Projeto-2---Semana-7?node-id=0-1&t=vPQIx1eQP50FxE77-1

**Permissão de acesso:** Qualquer pessoa pode visualizar 



## 9. Conclusão

O desenvolvimento da Semana 7 permitiu iniciar a migração do sistema Moral Cell para React, utilizando uma arquitetura baseada em componentes reutilizáveis e gerenciamento de estados.

A prototipação no Figma permitiu representar os principais fluxos de interação e incorporar melhorias identificadas durante a avaliação heurística do Projeto 1.

A interface desenvolvida passou pelas verificações de lint e build, estabelecendo uma base para as próximas etapas de desenvolvimento e integração com o backend.