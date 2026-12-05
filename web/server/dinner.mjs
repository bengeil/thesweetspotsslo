import { createHash, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { createServer } from "node:http";
import { dirname } from "node:path";
import { DatabaseSync } from "node:sqlite";

const password = process.env.DINNER_HOST_PASSWORD;
if (!password || password.length < 16) {
  throw new Error("Set DINNER_HOST_PASSWORD to at least 16 characters.");
}

const allowedOrigin = process.env.DINNER_SITE_ORIGIN;
const databasePath = process.env.DINNER_DB_PATH || ".dinner-data/responses.sqlite";
mkdirSync(dirname(databasePath), { recursive: true, mode: 0o700 });
const database = new DatabaseSync(databasePath);
database.exec(`
  CREATE TABLE IF NOT EXISTS guests (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    answer TEXT NOT NULL CHECK (answer IN ('yes', 'no'))
  )
`);

const columns = database.prepare("PRAGMA table_info(guests)").all();
if (!columns.some((column) => column.name === "plus_one")) {
  database.exec("ALTER TABLE guests ADD COLUMN plus_one INTEGER NOT NULL DEFAULT 0 CHECK (plus_one IN (0, 1))");
}
if (!columns.some((column) => column.name === "bring_dish")) {
  database.exec("ALTER TABLE guests ADD COLUMN bring_dish TEXT CHECK (bring_dish IN ('yes', 'no') OR bring_dish IS NULL)");
}

const saveGuest = database.prepare(`
  INSERT INTO guests (id, name, answer, plus_one, bring_dish) VALUES (?, ?, ?, ?, ?)
  ON CONFLICT(id) DO UPDATE SET
    name = excluded.name, answer = excluded.answer, plus_one = excluded.plus_one,
    bring_dish = excluded.bring_dish
`);
const listGuests = database.prepare("SELECT name, answer, plus_one, bring_dish FROM guests ORDER BY name COLLATE NOCASE");
const digest = (value) => createHash("sha256").update(value).digest();
const hostToken = digest(`Bearer ${password}`);

function reply(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(body === undefined ? undefined : JSON.stringify(body));
}

async function readGuest(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request.iterator({ destroyOnReturn: false })) {
    size += chunk.length;
    if (size > 2048) {
      request.resume();
      return null;
    }
    chunks.push(chunk);
  }
  try {
    const { id, name, answer, plusOne = false, bringDish = null } = JSON.parse(Buffer.concat(chunks).toString());
    if (typeof id !== "string" ||
        !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id) ||
        typeof name !== "string" || !name.trim() || name.length > 100 ||
        !["yes", "no"].includes(answer) || typeof plusOne !== "boolean" ||
        !["yes", "no", null].includes(bringDish)) return null;
    return { id, name: name.trim(), answer, plusOne: answer === "yes" && plusOne,
      bringDish: answer === "yes" ? bringDish : null };
  } catch {
    return null;
  }
}

const server = createServer(async (request, response) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Vary", "Origin");

  if (allowedOrigin && request.headers.origin === allowedOrigin) {
    response.setHeader("Access-Control-Allow-Origin", allowedOrigin);
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type");
  }

  try {
    if (request.method === "OPTIONS" && ["/rsvp", "/guests"].includes(request.url)) {
      return reply(response, 204);
    }

    if (request.method === "POST" && request.url === "/rsvp") {
      if (request.headers["content-type"]?.split(";")[0] !== "application/json") {
        return reply(response, 415);
      }
      const guest = await readGuest(request);
      if (!guest) return reply(response, 400);
      saveGuest.run(guest.id, guest.name, guest.answer, Number(guest.plusOne), guest.bringDish);
      return reply(response, 204);
    }

    if (request.method === "GET" && request.url === "/guests") {
      if (!timingSafeEqual(hostToken, digest(request.headers.authorization || ""))) {
        return reply(response, 401);
      }
      const guests = listGuests.all().map(({ name, answer, plus_one, bring_dish }) => ({
        name, answer, plusOne: Boolean(plus_one), bringDish: bring_dish,
      }));
      return reply(response, 200, guests);
    }

    reply(response, 404);
  } catch (error) {
    console.error("Dinner request failed", error);
    reply(response, 500);
  }
});

server.listen(Number(process.env.PORT || 3011), process.env.DINNER_API_HOST || "127.0.0.1", () => {
  console.log("Dinner RSVP service is listening.");
});
