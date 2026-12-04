# SecretarIA

SecretarIA é um protótipo de assistente de secretaria em linha de comando. Ele envia as mensagens do usuário à API Gemini e permite que o modelo acione funções locais para consultar e alterar dados de calendário e e-mail.

## O que está implementado

- Conversa interativa com o Gemini usando `gemini-3.5-flash-lite`.
- Consulta de data (atualmente fixa em `02/12/2026`).
- Consulta de eventos por data, agendamento e remarcação no calendário em memória.
- Consulta da caixa de entrada e inclusão de mensagens na lista de e-mails em memória.
- Dados de exemplo definidos em `src/tools/calendar.js` e `src/tools/email.js`.

O calendário e a caixa de entrada são apenas dados simulados em memória. Alterações feitas durante a execução não são persistidas quando o programa termina. O código não se conecta a uma agenda ou conta de e-mail real.

## Requisitos

- Node.js 20.6 ou superior, necessário para `process.loadEnvFile`.
- Uma chave de API do Google AI Studio com acesso à Gemini API.

## Configuração

Na raiz do projeto, instale as dependências:

```bash
npm install
```

Crie um arquivo `.env` na raiz do projeto com sua chave:

```env
GOOGLE_API_KEY=sua_chave_aqui
```

Não compartilhe nem versione esse arquivo. Ele já está listado no `.gitignore`.

## Como executar

Na raiz do projeto:

```bash
node src/secretaria.js
```

Digite uma solicitação no prompt `Você:`. Para encerrar, use `Ctrl+C`.

Exemplos de solicitações:

- “Quais eventos tenho em 2025-04-28?”
- “Agende reunião de equipe para 2025-04-28 às 11:00.”
- “Quais e-mails chegaram?”

As datas usadas pelas funções de calendário devem estar no formato `AAAA-MM-DD` e os horários no formato `HH:MM`.

## Estrutura

```text
src/
  secretaria.js       # Conversa com Gemini e executa chamadas de função
  tools/
    calendar.js       # Dados e funções simuladas de calendário
    email.js          # Caixa de entrada e funções simuladas de e-mail
```
