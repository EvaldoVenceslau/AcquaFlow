# 🏊 AcquaFlow — Sistema de Gestão para Escola de Natação

> Sistema web completo para gerenciamento de alunos, mensalidades, frequência e finanças de escolas de natação com múltiplas unidades.

---

## ✨ Funcionalidades

- 🔐 **Login seguro** com opção de permanecer conectado
- 🏢 **Multi-unidade** — gerencie várias unidades a partir de um único acesso
- 📊 **Dashboard** com KPIs financeiros em tempo real (receitas, despesas, saldo, frequência)
- 👥 **Cadastro de alunos** com nível, mensalidade, vencimento e contato
- 💰 **Controle financeiro** — receitas recebidas vs despesas operacionais
- 📅 **Registro de frequência** por dia letivo
- 🔔 **Alertas automáticos** de vencimento (5 dias antes) e atraso (1 dia após)
- 📲 **Integração WhatsApp** com mensagem pré-preenchida por aluno

---

## 🖼️ Preview

> ⚠️ **Todos os dados exibidos são fictícios.** Os dados reais serão integrados via banco de dados após aprovação do cliente.

| Tela | Descrição |
|------|-----------|
| Login | Autenticação segura com show/hide senha |
| Seleção de Unidade | Escolha entre as unidades cadastradas |
| Dashboard | Painel com gráficos e indicadores financeiros |
| Alunos | Lista completa com busca, filtro e ações rápidas |
| Frequência | Marcar presença/falta por dia letivo |
| Financeiro | DRE simplificado com lançamento de despesas |
| Alertas | Notificações de inadimplência com link para WhatsApp |

---

## 🚀 Como rodar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org) v18 ou superior
- npm (já vem com o Node.js)

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/acquaflow.git
cd acquaflow

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm start
```

O sistema abrirá automaticamente em `http://localhost:3000`

### Credenciais de demonstração

```
Usuário: demo
Senha:   demo1234
```

---

## 🛠️ Tecnologias

| Tecnologia | Uso |
|------------|-----|
| **React 18** | Interface do usuário |
| **Recharts** | Gráficos do dashboard |
| **JavaScript (ES2022)** | Lógica da aplicação |
| **CSS-in-JS** | Estilização inline sem dependências extras |

### Próximas integrações (pós-aprovação)

| Tecnologia | Finalidade |
|------------|-----------|
| **Supabase** | Banco de dados PostgreSQL na nuvem + autenticação |
| **Vercel** | Deploy e hospedagem |
| **Z-API / Evolution API** | Envio automático de mensagens WhatsApp |

---

## 📁 Estrutura do Projeto

```
acquaflow/
├── public/
│   └── index.html          # HTML base
├── src/
│   ├── index.js            # Entry point React
│   └── App.jsx             # Aplicação completa (componentes + lógica)
├── package.json
└── README.md
```

---

## ⚠️ Aviso sobre os dados

Este repositório contém **apenas dados fictícios de demonstração** (`ALUNO DEMO 01`, `ALUNO PRIME 02`, etc.).

Os dados reais dos alunos serão carregados de forma segura via banco de dados (Supabase) após a aprovação e configuração do ambiente de produção. **Nenhum dado pessoal real está presente neste repositório.**

---

## 📄 Licença

Projeto desenvolvido sob encomenda. Todos os direitos reservados.
