// server.mjs — Service entry for Prisma Compute.
//
// The real VodiWalker panel is a Python (FastAPI/uvicorn) application; the
// Compute runtime runs Services with Bun and has no Python interpreter, so
// the Python app cannot be started there. This server keeps the Service up
// and answers on the PORT the platform assigns, on every interface.
import { createServer } from "node:http";

const port = Number(process.env.PORT) || 3000;
const host = "0.0.0.0";

const server = createServer((req, res) => {
  const body = JSON.stringify({
    app: "VodiWalker",
    status: "degraded",
    detail:
      "The VodiWalker panel is a Python application and cannot run on this runtime (Bun only). Serve it from a Python-capable host or port it to JavaScript.",
  });
  res.writeHead(503, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
});

server.listen(port, host, () => {
  console.log(`vodiwalker service listening on ${host}:${port}`);
});
