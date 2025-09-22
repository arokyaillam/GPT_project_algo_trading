import Fastify from "fastify";
import cors from "@fastify/cors";

const server = Fastify({ logger: true });

async function buildServer() {
  // Register CORS inside async function
  await server.register(cors, {
    origin: ["http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  });

  server.get("/health", async () => {
    return { ok: true };
  });

  return server;
}

const start = async () => {
  try {
    const app = await buildServer();
    await app.listen({ port: 4000 });
    console.log("🚀 Backend running on http://localhost:4000");
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();
