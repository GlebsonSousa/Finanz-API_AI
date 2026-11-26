require("dotenv").config({ quiet: true }); // Carrega variáveis de ambiente do .env
const express = require("express");
const OpenAI = require("openai");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

if (!process.env.OPENAI_API_KEY) {
  console.error("❌ OPENAI_API_KEY não definida. Copie o .env.example para .env e preencha.");
  process.exit(1);
}

const prompt = fs.readFileSync(path.join(__dirname, "finanzai-prompt.txt"), "utf-8");

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Às vezes o modelo devolve o JSON dentro de ```json ... ```; isso remove a cerca
function extrairJson(texto) {
  return texto.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
}

app.get("/", (req, res) => {
  return res.status(200).send("API RODANDO");
});

app.post("/ia-finanzapp", async (req, res) => {
  let { mensagem } = req.body;

  if (!mensagem) {
    return res.status(400).json({ error: "Mensagem é obrigatória." });
  }

  if (typeof mensagem !== "string") {
    mensagem = JSON.stringify(mensagem);
  }

  try {
    const response = await openai.chat.completions.create({
      model: process.env.MODEL || "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: prompt },
        { role: "user", content: mensagem },
      ],
    });

    const output = response.choices[0].message.content;

    let json;
    try {
      json = JSON.parse(extrairJson(output));
    } catch (parseError) {
      console.error("Resposta da IA não veio em JSON:", output);
      return res.status(502).json({ error: "A IA respondeu num formato inválido." });
    }

    // Junta as quebras de linha numa linha só
    if (typeof json.mensagem === "string") {
      json.mensagem = json.mensagem.replace(/\n/g, " ").replace(/\s+/g, " ").trim();
    }

    res.json(json);
  } catch (err) {
    console.error("Erro ao chamar IA:", err.message);
    res.status(500).json({ error: "Erro ao processar a mensagem da IA." });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 API da Finanz AI rodando em http://localhost:${PORT}`);
});
