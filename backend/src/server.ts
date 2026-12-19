import express, { type ErrorRequestHandler, type Request as Req, type Response as Res } from "express";
import { ObjectId } from "mongodb";
import { admin } from "./routes-admin";
import * as contact from "./handlers/contact";
import * as doorstep from "./handlers/doorstep-service";
import * as goldCheck from "./handlers/gold-check";
import * as goldRates from "./handlers/gold-rates";
import * as goldSell from "./handlers/gold-sell";
import * as loan from "./handlers/loan-calculator";
import { contentCollection } from "./lib/content";
import { mediaCollection } from "./lib/media";

const app = express();
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.set("X-Robots-Tag", "noindex, nofollow");
  res.set("X-Content-Type-Options", "nosniff");
  res.set("Cache-Control", "no-store");
  next();
});

/** Runs a web-standard handler (Request in, Response out) under Express. */
const web = (handler: (request: Request) => Promise<Response>) => async (req: Req, res: Res) => {
  const headers = new Headers();
  for (const [key, value] of Object.entries(req.headers)) {
    if (typeof value === "string") headers.set(key, value);
  }
  if (!headers.has("x-forwarded-for")) headers.set("x-forwarded-for", req.socket.remoteAddress ?? "unknown");
  const hasBody = Buffer.isBuffer(req.body) && req.body.length > 0;
  const response = await handler(
    new Request(`http://backend${req.originalUrl}`, {
      method: req.method,
      headers,
      body: hasBody ? new Uint8Array(req.body) : undefined,
    }),
  );
  response.headers.forEach((value, key) => res.set(key, value));
  res.status(response.status).send(Buffer.from(await response.arrayBuffer()));
};

const forms = {
  "/api/contact": contact,
  "/api/doorstep-service": doorstep,
  "/api/gold-check": goldCheck,
  "/api/gold-sell": goldSell,
  "/api/loan-calculator": loan,
};
for (const [path, handler] of Object.entries(forms)) {
  app.post(path, express.raw({ type: () => true, limit: "100kb" }), web(handler.POST));
  if ("GET" in handler) app.get(path, web(handler.GET as () => Promise<Response>));
}
app.get("/api/gold-rates", web(goldRates.GET));

/** Everything the admin has saved. The website merges this over its built-in defaults. */
app.get("/api/content", async (_req, res) => {
  const docs = await (await contentCollection()).find().toArray();
  res.json(Object.fromEntries(docs.map((doc) => [doc.key, doc.data])));
});

app.get("/api/media/:id", async (req, res) => {
  const { id } = req.params;
  const doc = ObjectId.isValid(id) ? await (await mediaCollection()).findOne({ _id: new ObjectId(id) }) : null;
  if (!doc) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  // An upload never changes: replacing an image creates a new id.
  res.set("Cache-Control", "public, max-age=31536000, immutable");
  res.type(doc.contentType).send(Buffer.from(doc.data.buffer));
});

app.get("/health", (_req, res) => {
  res.json({ ok: true, database: Boolean(process.env.MONGODB_URI) });
});

app.use("/api/admin", admin);

const onError: ErrorRequestHandler = (error, _req, res, _next) => {
  console.error(error);
  const status = error.status === 413 || error.status === 400 ? error.status : 500;
  const message = status === 413 ? "File or request is too large" : status === 400 ? "Invalid request" : "Internal server error";
  res.status(status).json({ error: message });
};
app.use(onError);

// Vercel imports the app; everywhere else it listens on a port.
if (!process.env.VERCEL) {
  const port = Number(process.env.PORT) || 4000;
  app.listen(port, () => console.log(`Backend on http://localhost:${port}`));
}

export default app;
