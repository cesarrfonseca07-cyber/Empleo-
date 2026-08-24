import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set. AI features will fallback to template generators.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Health check
  app.get("/api/health", (_req: Request, res: Response) => {
    res.json({ status: "ok", time: new Date().toISOString() });
  });

  // AI Endpoint: Optimize or format a Ficha
  app.post("/api/gemini/optimize-ficha", async (req: Request, res: Response) => {
    try {
      const { ficha, targetPlatform } = req.body;
      if (!ficha) {
        return res.status(400).json({ error: "Ficha data is required" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        // Fallback response if no API key is provided
        return res.json({
          optimizedSummary: ficha.description || "Perfil optimizado para el mercado laboral colombiano.",
          atsKeywords: ["Trabajo en Equipo", "Orientación a Resultados", "Comunicación Asertiva", "Gestión de Tiempo", "Resolución de Problemas"],
          cnoCodeSuggestion: "Código CNO sugerido: Depende de la ocupación exacta en SENA/SPE",
          whatsAppFormatted: `📌 *VACANTE DISPONIBLE EN BOGOTÁ / COLOMBIA*\n*Cargo:* ${ficha.title || "Vacante"}\n*Modalidad:* ${ficha.modality || "Presencial"}\n*Ubicación:* ${ficha.location || "Bogotá"}\n*Salario:* ${ficha.salary || "A convenir"}\n*Requisitos:* ${ficha.requirements || "Ver detalle"}\n*Contacto / Postulación:* ${ficha.contactUrl || "Enviar HV"}`,
          linkedInFormatted: `🚨 ¡ESTAMOS CONTRATANDO! 🚨\n\nBuscamos talento para la posición de *${ficha.title || "Profesional"}* en ${ficha.location || "Bogotá, Colombia"}.\n\n🔹 Modalidad: ${ficha.modality || "Híbrido"}\n🔹 Salario: ${ficha.salary || "Competitivo"}\n🔹 Requisitos: ${ficha.requirements || "Experiencia afín"}\n\n👉 Postúlate o comparte con alguien a quien le pueda interesar. #TrabajoSiHay #EmpleoBogota #VacantesColombia #SPE`,
          improvementTips: [
            "Asegúrate de incluir el nivel de experiencia mínimo en meses o años.",
            "Indica si el salario incluye todas las prestaciones de ley.",
            "Para Bogotá Trabaja y SPE, especifica la localidad de trabajo para atraer candidatos cercanos."
          ]
        });
      }

      const prompt = `Eres un consultor experto en empleabilidad y reclutamiento en Colombia (con amplio conocimiento del Servicio Público de Empleo SPE, Bogotá Trabaja de la Alcaldía Mayor de Bogotá, y LinkedIn Colombia).
Analiza los datos de esta ficha técnica de empleo o perfil laboral:

Título/Cargo: ${ficha.title || "No especificado"}
Tipo de Ficha: ${ficha.type === "candidato" ? "Ficha de Candidato / Hoja de Vida Sintética" : "Ficha de Vacante Laboral (Empleador)"}
Empresa/Sector: ${ficha.company || "Empresa en Colombia"}
Ubicación/Localidad: ${ficha.location || "Bogotá, Colombia"}
Modalidad: ${ficha.modality || "Presencial"}
Tipo de Contrato: ${ficha.contractType || "Término Indefinido"}
Salario/Aspiración: ${ficha.salary || "A convenir"}
Nivel Educativo: ${ficha.educationLevel || "Técnico/Tecnólogo/Profesional"}
Experiencia: ${ficha.experience || "1 año"}
Descripción/Funciones: ${ficha.description || "No detallada"}
Requisitos: ${ficha.requirements || "No especificados"}
Beneficios: ${ficha.benefits || "Prestaciones de ley"}
Canal de Postulación: ${ficha.contactUrl || "Portal oficial"}
Plataforma Objetivo: ${targetPlatform || "General (SPE, Bogotá Trabaja, LinkedIn)"}

Por favor devuelve un JSON con la siguiente estructura exacta:
{
  "optimizedSummary": "Texto profesional pulido y persuasivo adaptado al mercado colombiano (máx 150 palabras)",
  "atsKeywords": ["palabra_clave_1", "palabra_clave_2", "palabra_clave_3", "palabra_clave_4", "palabra_clave_5", "palabra_clave_6"],
  "cnoCodeSuggestion": "Código y denominación CNO (Clasificación Nacional de Ocupaciones SENA) sugerida",
  "whatsAppFormatted": "Texto listo para copiar y pegar en grupos de WhatsApp de empleo / canal Empleo en Bogotá, con emojis y formato de negritas (*palabra*)",
  "linkedInFormatted": "Publicación atractiva para LinkedIn con estructura de gancho, requisitos, llamada a la acción y hashtags relevantes (#TrabajoSiHay #EmpleoBogota #SPE #VacantesColombia)",
  "speFormatted": "Estructura formal según lineamientos del Servicio Público de Empleo (SPE) y Bogotá Trabaja",
  "improvementTips": [
    "Consejo 1 específico para optimizar la postulación o publicación",
    "Consejo 2 sobre rangos salariales o requisitos",
    "Consejo 3 sobre filtros de selección o leyes laborales en Colombia"
  ]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text || "{}";
      const parsedData = JSON.parse(rawText);
      res.json(parsedData);
    } catch (error: any) {
      console.error("Error optimizing ficha:", error);
      res.status(500).json({
        error: "Error procesando con IA",
        details: error?.message || String(error),
      });
    }
  });

  // AI Endpoint: Generate complete Draft Ficha from a single sentence or title
  app.post("/api/gemini/generate-draft", async (req: Request, res: Response) => {
    try {
      const { query, type } = req.body;
      if (!query) {
        return res.status(400).json({ error: "Query is required" });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.json({
          title: query,
          type: type || "vacante",
          company: "Empresa Líder del Sector",
          location: "Bogotá D.C. (Localidad Chapinero)",
          modality: "Híbrido",
          contractType: "Término Indefinido",
          salary: "$2.500.000 - $3.500.000 COP + Prestaciones de ley",
          educationLevel: "Tecnólogo o Profesional",
          experience: "1 a 2 años en cargos similares",
          description: `Buscamos ${query} para integrarse a nuestro equipo de trabajo en Bogotá, aportando valor en los procesos operativos y estratégicos.`,
          requirements: "• Manejo de herramientas ofimáticas y software especializado\n• Capacidad de trabajo en equipo y orientación al logro\n• Residencia en Bogotá o disponibilidad de desplazamiento",
          benefits: "• Contrato directo con la compañía\n• Auxilio de transporte y beneficios extralegales\n• Oportunidades de crecimiento y capacitación",
          cnoCode: "2162 - Ocupaciones afines",
          contactUrl: "https://bogotatrabaja.gov.co/"
        });
      }

      const prompt = `Eres un experto en el mercado laboral colombiano (SPE y Bogotá Trabaja).
Genera una Ficha Técnica completa y realista basada en la siguiente idea/solicitud: "${query}".
Tipo de Ficha solicitada: ${type === "candidato" ? "Ficha de Perfil Profesional (Candidato)" : "Ficha de Vacante Laboral (Empleador)"}.

Debes devolver un JSON con esta estructura exacta:
{
  "title": "Título profesional estándar en Colombia",
  "type": "${type === "candidato" ? "candidato" : "vacante"}",
  "company": "Nombre de empresa o 'Empresa del Sector X'",
  "location": "Localidad de Bogotá o Ciudad de Colombia (ej. Bogotá D.C. - Chapinero / Fontibón / Remoto Colombia)",
  "modality": "Presencial | Híbrido | Remoto",
  "contractType": "Término Indefinido | Término Fijo | Obra o Labor | Prestación de Servicios | Aprendizaje SENA",
  "salary": "Monto en COP realista con prestaciones (ej: $2.800.000 - $3.200.000 COP + Prestaciones de ley)",
  "educationLevel": "Bachiller | Técnico | Tecnólogo | Profesional Universitario | Especialización",
  "experience": "Tiempo estimado de experiencia requerido o acumulado",
  "description": "Descripción clara de las responsabilidades principales o síntesis de perfil (2 párrafos concisos)",
  "requirements": "Lista con viñetas (•) de 4 a 5 requisitos técnicos, blandos y de herramientas",
  "benefits": "Lista con viñetas (•) de beneficios laborales comunes en Colombia",
  "cnoCode": "Código numérico CNO y título de ocupación oficial SENA",
  "contactUrl": "https://bogotatrabaja.gov.co/ o enlace de postulación"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.7-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const rawText = response.text || "{}";
      const parsed = JSON.parse(rawText);
      res.json(parsed);
    } catch (error: any) {
      console.error("Error generating draft:", error);
      res.status(500).json({ error: "Error generando ficha con IA" });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
