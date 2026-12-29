import type { IncomingMessage, ServerResponse } from "node:http"
import { defineConfig, loadEnv, type Plugin } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { POST } from "./api/contact"

function readBody(req: IncomingMessage): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on("data", (chunk) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
    })
    req.on("end", () => resolve(Buffer.concat(chunks)))
    req.on("error", reject)
  })
}

async function writeResponse(res: ServerResponse, response: Response) {
  res.statusCode = response.status
  response.headers.forEach((value, key) => {
    res.setHeader(key, value)
  })
  res.end(Buffer.from(await response.arrayBuffer()))
}

function contactApiPlugin(): Plugin {
  return {
    name: "contact-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split("?")[0]
        if (path !== "/api/contact") {
          next()
          return
        }

        if (req.method !== "POST") {
          res.statusCode = 405
          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ error: "No se pudo enviar el mensaje." }))
          return
        }

        try {
          const body = await readBody(req)
          const request = new Request("http://localhost/api/contact", {
            method: "POST",
            headers: { "Content-Type": req.headers["content-type"] ?? "application/json" },
            body,
          })
          await writeResponse(res, await POST(request))
        } catch (error) {
          console.error(error)
          res.statusCode = 500
          res.setHeader("Content-Type", "application/json")
          res.end(JSON.stringify({ error: "No se pudo enviar el mensaje." }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "")
  for (const key of ["ACTIVEPIECES_WEBHOOK_URL", "ACTIVEPIECES_WEBHOOK_SECRET"] as const) {
    if (env[key]) process.env[key] = env[key]
  }

  return {
    plugins: [react(), tailwindcss(), contactApiPlugin()],
  }
})
