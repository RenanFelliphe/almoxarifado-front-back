# Sistema de Controle de Empréstimos do Almoxarifado

## 1. Contexto do Problema

O setor de almoxarifado da escola está enfrentando problemas com o controle de materiais. Atualmente, o empréstimo de notebooks, multímetros e kits de robótica é feito em um caderno de papel.

Esse processo tem gerado diversos problemas, como:

* Equipamentos desaparecendo;
* Alunos esquecendo de devolver os materiais dentro do prazo;
* Dificuldade para identificar com quem determinado equipamento está;
* Falta de um histórico confiável dos empréstimos realizados;
* Dificuldade para acompanhar equipamentos que estão atrasados.

Diante disso, a equipe de desenvolvimento foi contratada para **digitalizar e automatizar o processo de controle do almoxarifado**.

---

## 2. Objetivo Geral

Desenvolver uma **aplicação web Fullstack**, composta por **Front-end, API e Banco de Dados**, que permita ao almoxarife gerenciar:

* O catálogo de equipamentos;
* O cadastro de alunos;
* O fluxo de empréstimos;
* O fluxo de devoluções;
* O histórico de empréstimos;
* O acompanhamento de equipamentos em atraso.

---

# 3. Regras de Negócio e Requisitos do Sistema

Para que o sistema seja aprovado pelo cliente, ele deverá obrigatoriamente atender às seguintes regras.

## 3.1. Cadastros Básicos

### Alunos

O sistema deve permitir o cadastro e gerenciamento de alunos.

Cada aluno deverá possuir, no mínimo:

* Nome;
* Matrícula.

### Equipamentos

O sistema deve manter um catálogo de equipamentos.

Cada equipamento deverá possuir, no mínimo:

* Nome;
* Número de patrimônio;
* Status atual.

O status do equipamento deverá indicar uma das seguintes situações:

* `Disponível`;
* `Emprestado`;
* `Em manutenção`.

---

## 3.2. Fluxo de Empréstimo

O almoxarife deve conseguir registrar a saída de um equipamento, vinculando-o a um aluno.

Todo empréstimo deverá registrar:

* O equipamento emprestado;
* O aluno responsável;
* A data e hora exatas da retirada;
* A data limite para devolução.

### Regra crítica da API

A API **jamais poderá permitir que um equipamento seja emprestado caso seu status não seja `Disponível`**.

Essa validação deverá existir no Back-end, independentemente das validações realizadas no Front-end.

### Regra da interface

Na tela de registro de empréstimo, o formulário deverá apresentar **somente equipamentos que estejam disponíveis no almoxarifado naquele momento**.

Equipamentos:

* Emprestados;
* Em manutenção;

não deverão aparecer como opções para um novo empréstimo.

### Regra de empréstimo por aluno

**Não será permitido realizar um empréstimo para um aluno que já possua um empréstimo ativo.**

Um empréstimo será considerado ativo enquanto o equipamento ainda não tiver sido devolvido.

---

## 3.3. Fluxo de Devolução e Histórico

Quando o aluno devolver o material, o sistema deverá:

1. Registrar a data e hora da devolução;
2. Finalizar o empréstimo;
3. Atualizar o status do equipamento para `Disponível`;
4. Permitir que o equipamento seja emprestado novamente.

### Regra crítica do Banco de Dados

Um empréstimo finalizado **não deverá ser apagado do banco de dados**.

O registro deverá permanecer armazenado como histórico.

Isso permitirá que o almoxarifado consulte posteriormente:

* Quem utilizou determinado equipamento;
* Qual equipamento foi utilizado;
* Quando o equipamento foi retirado;
* Quando deveria ter sido devolvido;
* Quando foi efetivamente devolvido.

Essa informação será importante, por exemplo, caso seja identificado posteriormente algum defeito ou problema em um equipamento.

---

# 4. Painel de Controle — Dashboard

A tela inicial do sistema deverá apresentar um resumo rápido da situação do almoxarifado.

O Dashboard deverá permitir visualizar informações relevantes sobre a operação, incluindo os empréstimos atualmente ativos.

## Empréstimos em atraso

Deverá existir uma lista destacando visualmente **todos os empréstimos que estão em atraso**.

Um empréstimo será considerado atrasado quando:

```text
Data atual > Data limite para devolução
```

e o equipamento **ainda não tiver sido devolvido**.

Os empréstimos atrasados deverão receber um destaque visual para facilitar a identificação pelo almoxarife.

---

# 5. Requisitos Técnicos e Stack

O projeto deverá utilizar a seguinte stack tecnológica:

| Camada         | Tecnologia        |
| -------------- | ----------------- |
| Banco de Dados | MySQL             |
| Back-end / API | Node.js + Express |
| Comunicação    | JSON              |
| Front-end      | Next.js           |

## Banco de Dados

O banco de dados deverá ser desenvolvido utilizando **MySQL**.

## Back-end

A API deverá ser desenvolvida utilizando:

* Node.js;
* Express;
* Comunicação através de JSON.

A API será responsável por implementar as regras de negócio e garantir a integridade das operações.

## Front-end

A interface da aplicação deverá ser desenvolvida utilizando **Next.js**.

O Front-end será responsável pela interação do almoxarife com o sistema e pelo consumo da API.

---

# 6. Entregáveis e Fases do Projeto

Para garantir que o planejamento seja realizado antes do início da implementação, o projeto será dividido em **duas fases de entrega**.

---

## Fase 1 — Ideação e Planejamento

Esta fase deverá ser concluída **antes do início da codificação**.

### 6.1. DER — Diagrama de Entidade-Relacionamento

Deverá ser desenvolvido um **Diagrama de Entidade-Relacionamento (DER)** representando:

* As tabelas que serão criadas no MySQL;
* Os atributos de cada tabela;
* As chaves primárias;
* As chaves estrangeiras;
* Os relacionamentos entre as entidades;
* As cardinalidades dos relacionamentos, como `1:N` e `N:N`, quando aplicável.

O DER deverá servir como base para a criação do banco de dados.

### 6.2. Mapeamento de Rotas da API

Deverá ser elaborado um documento contendo todas as rotas que serão disponibilizadas pela API.

O documento deverá informar, para cada rota:

* Método HTTP;
* Endpoint;
* Finalidade;
* Dados necessários para a requisição;
* Resultado esperado.

As rotas deverão ser documentadas utilizando o **formato `.http`**, seguindo o padrão utilizado nos projetos da equipe.

Exemplos:

```http
POST /equipamentos
```

Responsável por cadastrar um novo equipamento.

```http
PUT /emprestimos/devolucao
```

Responsável por registrar a devolução de um equipamento.

---

# 7. Fase 2 — Produto Final

Após a conclusão e aprovação da Fase 1, deverá ser desenvolvido o produto completo.

Os entregáveis serão:

### 7.1. Código-fonte da API

Código completo do Back-end desenvolvido com:

* Node.js;
* Express;
* Integração com MySQL;
* Todas as regras de negócio especificadas;
* Endpoints documentados.

### 7.2. Código-fonte do Front-end

Código completo da aplicação Front-end desenvolvida com **Next.js**, contendo as telas necessárias para:

* Cadastro de alunos;
* Cadastro de equipamentos;
* Registro de empréstimos;
* Registro de devoluções;
* Consulta do histórico;
* Visualização do Dashboard;
* Identificação de empréstimos atrasados.

### 7.3. Arquivo SQL

Deverá ser entregue um arquivo `.sql` contendo os scripts necessários para criação e configuração do banco de dados.

O arquivo deverá permitir:

* Criar o banco de dados;
* Criar as tabelas;
* Criar os relacionamentos;
* Definir chaves primárias e estrangeiras;
* Inserir dados iniciais, quando necessário.

---

# 8. Resumo das Entregas

| Fase       | Entregável     | Descrição                                         |
| ---------- | -------------- | ------------------------------------------------- |
| **Fase 1** | DER            | Diagrama das entidades, tabelas e relacionamentos |
| **Fase 1** | Rotas da API   | Documentação das rotas no formato `.http`         |
| **Fase 2** | API            | Código-fonte completo do Back-end                 |
| **Fase 2** | Front-end      | Código-fonte completo da aplicação Next.js        |
| **Fase 2** | Banco de Dados | Arquivo `.sql` para criação do banco e tabelas    |

---

# 9. Critérios Fundamentais do Sistema

O sistema deverá obrigatoriamente garantir que:

* Um equipamento indisponível **nunca possa ser emprestado pela API**;
* A interface de empréstimo mostre somente equipamentos disponíveis;
* Um aluno não possa possuir mais de um empréstimo ativo;
* Todo empréstimo registre a retirada e a data limite de devolução;
* Toda devolução registre a data em que ocorreu;
* Equipamentos devolvidos retornem ao status `Disponível`;
* Empréstimos finalizados permaneçam armazenados no banco;
* O histórico de empréstimos possa ser consultado posteriormente;
* O Dashboard identifique visualmente os empréstimos em atraso;
* O banco de dados seja desenvolvido em MySQL;
* A API seja desenvolvida com Node.js e Express;
* O Front-end seja desenvolvido com Next.js.