# Finanz AI — API de interpretação

Primeira versão da **Finanz AI**, um assistente financeiro no WhatsApp. Esta API recebe uma mensagem informal do usuário e devolve, em JSON, o que a IA entendeu: quais comandos executar e qual resposta mandar.

> A versão completa, com banco de dados, histórico e relatórios, está em [BackendFinazAI](https://github.com/GlebsonSousa/BackendFinazAI).

## Exemplo

```bash
curl -X POST http://localhost:3000/ia-finanzapp \
  -H "Content-Type: application/json" \
  -d '{"mensagem": "gastei 20 no uber"}'
```

```json
{
  "comandos": [
    { "comando": "adicionar_gasto", "item": "uber", "valor": 20, "categoria": "transporte" }
  ],
  "mensagem": "Gasto registrado! Uber, R$ 20,00 em Transporte."
}
```

## Tecnologias

Node.js · Express · OpenAI API

## Como rodar

```bash
npm install
cp .env.example .env   # coloque a sua OPENAI_API_KEY
npm run dev            # ou: npm start
```

| Variável | Descrição |
|---|---|
| `OPENAI_API_KEY` | Chave da API da OpenAI (obrigatória) |
| `MODEL` | Modelo usado (padrão: `gpt-4o-mini`) |
| `PORT` | Porta do servidor (padrão: 3000) |

## Autor

Glebson Sousa — [GitHub](https://github.com/GlebsonSousa) · [LinkedIn](https://www.linkedin.com/in/glebsonsousa)
