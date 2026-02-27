// src/index.ts
import express from "express";

// src/routes/feedbackRoute.ts
import { Router } from "express";

// src/lib/prisma.ts
import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

// generated/prisma/client.ts
import "process";
import * as path from "path";
import { fileURLToPath } from "url";
import "@prisma/client/runtime/client";

// generated/prisma/internal/class.ts
import * as runtime from "@prisma/client/runtime/client";
var config = {
  "previewFeatures": [],
  "clientVersion": "7.4.1",
  "engineVersion": "55ae170b1ced7fc6ed07a15f110549408c501bb3",
  "activeProvider": "sqlite",
  "inlineSchema": '// This is your Prisma schema file,\n// learn more about it in the docs: https://pris.ly/d/prisma-schema\n\ngenerator client {\n  provider = "prisma-client"\n  output   = "../generated/prisma"\n}\n\ndatasource db {\n  provider = "sqlite"\n}\n\nmodel Feedback {\n  id        Int      @id @default(autoincrement())\n  name      String\n  email     String\n  category  String\n  rating    Int\n  message   String\n  notify    Boolean\n  createdAt DateTime @default(now())\n}\n',
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
};
config.runtimeDataModel = JSON.parse('{"models":{"Feedback":{"fields":[{"name":"id","kind":"scalar","type":"Int"},{"name":"name","kind":"scalar","type":"String"},{"name":"email","kind":"scalar","type":"String"},{"name":"category","kind":"scalar","type":"String"},{"name":"rating","kind":"scalar","type":"Int"},{"name":"message","kind":"scalar","type":"String"},{"name":"notify","kind":"scalar","type":"Boolean"},{"name":"createdAt","kind":"scalar","type":"DateTime"}],"dbName":null}},"enums":{},"types":{}}');
config.parameterizationSchema = {
  strings: JSON.parse('["where","Feedback.findUnique","Feedback.findUniqueOrThrow","orderBy","cursor","Feedback.findFirst","Feedback.findFirstOrThrow","Feedback.findMany","data","Feedback.createOne","Feedback.createMany","Feedback.createManyAndReturn","Feedback.updateOne","Feedback.updateMany","Feedback.updateManyAndReturn","create","update","Feedback.upsertOne","Feedback.deleteOne","Feedback.deleteMany","having","_count","_avg","_sum","_min","_max","Feedback.groupBy","Feedback.aggregate","AND","OR","NOT","id","name","email","category","rating","message","notify","createdAt","equals","in","notIn","lt","lte","gt","gte","not","contains","startsWith","endsWith","set","increment","decrement","multiply","divide"]'),
  graph: "NQsQCxwAACgAMB0AAAQAEB4AACgAMB8CAAAAASABACoAISEBACoAISIBACoAISMCACkAISQBACoAISUgACsAISZAACwAIQEAAAABACABAAAAAQAgCxwAACgAMB0AAAQAEB4AACgAMB8CACkAISABACoAISEBACoAISIBACoAISMCACkAISQBACoAISUgACsAISZAACwAIQADAAAABAAgAwAABQAwBAAAAQAgAwAAAAQAIAMAAAUAMAQAAAEAIAMAAAAEACADAAAFADAEAAABACAIHwIAAAABIAEAAAABIQEAAAABIgEAAAABIwIAAAABJAEAAAABJSAAAAABJkAAAAABAQgAAAkAIAgfAgAAAAEgAQAAAAEhAQAAAAEiAQAAAAEjAgAAAAEkAQAAAAElIAAAAAEmQAAAAAEBCAAACwAwAQgAAAsAMAgfAgAzACEgAQAyACEhAQAyACEiAQAyACEjAgAzACEkAQAyACElIAA0ACEmQAA1ACECAAAAAQAgCAAADgAgCB8CADMAISABADIAISEBADIAISIBADIAISMCADMAISQBADIAISUgADQAISZAADUAIQIAAAAEACAIAAAQACACAAAABAAgCAAAEAAgAwAAAAEAIA8AAAkAIBAAAA4AIAEAAAABACABAAAABAAgBRUAAC0AIBYAAC4AIBcAADEAIBgAADAAIBkAAC8AIAscAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAcACEiAQAcACEjAgAbACEkAQAcACElIAAdACEmQAAeACEDAAAABAAgAwAAFgAwFAAAFwAgAwAAAAQAIAMAAAUAMAQAAAEAIAscAAAaADAdAAAXABAeAAAaADAfAgAbACEgAQAcACEhAQAcACEiAQAcACEjAgAbACEkAQAcACElIAAdACEmQAAeACENFQAAIAAgFgAAJwAgFwAAIAAgGAAAIAAgGQAAIAAgJwIAAAABKAIAAAAEKQIAAAAEKgIAAAABKwIAAAABLAIAAAABLQIAAAABLgIAJgAhDhUAACAAIBgAACUAIBkAACUAICcBAAAAASgBAAAABCkBAAAABCoBAAAAASsBAAAAASwBAAAAAS0BAAAAAS4BACQAIS8BAAAAATABAAAAATEBAAAAAQUVAAAgACAYAAAjACAZAAAjACAnIAAAAAEuIAAiACELFQAAIAAgGAAAIQAgGQAAIQAgJ0AAAAABKEAAAAAEKUAAAAAEKkAAAAABK0AAAAABLEAAAAABLUAAAAABLkAAHwAhCxUAACAAIBgAACEAIBkAACEAICdAAAAAAShAAAAABClAAAAABCpAAAAAAStAAAAAASxAAAAAAS1AAAAAAS5AAB8AIQgnAgAAAAEoAgAAAAQpAgAAAAQqAgAAAAErAgAAAAEsAgAAAAEtAgAAAAEuAgAgACEIJ0AAAAABKEAAAAAEKUAAAAAEKkAAAAABK0AAAAABLEAAAAABLUAAAAABLkAAIQAhBRUAACAAIBgAACMAIBkAACMAICcgAAAAAS4gACIAIQInIAAAAAEuIAAjACEOFQAAIAAgGAAAJQAgGQAAJQAgJwEAAAABKAEAAAAEKQEAAAAEKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAJAAhLwEAAAABMAEAAAABMQEAAAABCycBAAAAASgBAAAABCkBAAAABCoBAAAAASsBAAAAASwBAAAAAS0BAAAAAS4BACUAIS8BAAAAATABAAAAATEBAAAAAQ0VAAAgACAWAAAnACAXAAAgACAYAAAgACAZAAAgACAnAgAAAAEoAgAAAAQpAgAAAAQqAgAAAAErAgAAAAEsAgAAAAEtAgAAAAEuAgAmACEIJwgAAAABKAgAAAAEKQgAAAAEKggAAAABKwgAAAABLAgAAAABLQgAAAABLggAJwAhCxwAACgAMB0AAAQAEB4AACgAMB8CACkAISABACoAISEBACoAISIBACoAISMCACkAISQBACoAISUgACsAISZAACwAIQgnAgAAAAEoAgAAAAQpAgAAAAQqAgAAAAErAgAAAAEsAgAAAAEtAgAAAAEuAgAgACELJwEAAAABKAEAAAAEKQEAAAAEKgEAAAABKwEAAAABLAEAAAABLQEAAAABLgEAJQAhLwEAAAABMAEAAAABMQEAAAABAicgAAAAAS4gACMAIQgnQAAAAAEoQAAAAAQpQAAAAAQqQAAAAAErQAAAAAEsQAAAAAEtQAAAAAEuQAAhACEAAAAAAAEyAQAAAAEFMgIAAAABMwIAAAABNAIAAAABNQIAAAABNgIAAAABATIgAAAAAQEyQAAAAAEAAAAABRUABhYABxcACBgACRkACgAAAAAABRUABhYABxcACBgACRkACgECAQIDAQUGAQYHAQcIAQkKAQoMAgsNAwwPAQ0RAg4SBBETARIUARMVAhoYBRsZCw"
};
async function decodeBase64AsWasm(wasmBase64) {
  const { Buffer } = await import("buffer");
  const wasmArray = Buffer.from(wasmBase64, "base64");
  return new WebAssembly.Module(wasmArray);
}
config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.mjs"),
  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.sqlite.wasm-base64.mjs");
    return await decodeBase64AsWasm(wasm);
  },
  importName: "./query_compiler_fast_bg.js"
};
function getPrismaClientClass() {
  return runtime.getPrismaClient(config);
}

// generated/prisma/internal/prismaNamespace.ts
import * as runtime2 from "@prisma/client/runtime/client";
var getExtensionContext = runtime2.Extensions.getExtensionContext;
var NullTypes2 = {
  DbNull: runtime2.NullTypes.DbNull,
  JsonNull: runtime2.NullTypes.JsonNull,
  AnyNull: runtime2.NullTypes.AnyNull
};
var TransactionIsolationLevel = runtime2.makeStrictEnum({
  Serializable: "Serializable"
});
var defineExtension = runtime2.Extensions.defineExtension;

// generated/prisma/client.ts
globalThis["__dirname"] = path.dirname(fileURLToPath(import.meta.url));
var PrismaClient = getPrismaClientClass();

// src/lib/prisma.ts
var connectionString = `${process.env.DATABASE_URL}`;
var adapter = new PrismaBetterSqlite3({ url: connectionString });
var prisma = new PrismaClient({ adapter });

// src/services/feedbackService.ts
var FeedbackService = class {
  async save(feedback) {
    console.log("Saving feedback", feedback);
    await prisma.feedback.create({
      data: feedback
    });
  }
  async getAll() {
    return await prisma.feedback.findMany({
      orderBy: {
        createdAt: "desc"
      }
    });
  }
};
var feedbackService_default = new FeedbackService();

// src/validators/feedbackValidators.ts
import { z } from "zod";
var feedbackSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email(),
  category: z.string().min(1, "Category is required"),
  rating: z.number().int().min(1).max(5, "Rating must be between 1 and 5"),
  message: z.string().min(1, "Message is required"),
  notify: z.boolean()
});

// src/controllers/feedbackControllers.ts
var FeedbackController = class {
  constructor(feedbackService) {
    this.feedbackService = feedbackService;
  }
  async create(req, res) {
    const result = feedbackSchema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({
        message: "Invalid feedback data",
        errors: result.error.flatten()
      });
    }
    const feedback = result.data;
    await this.feedbackService.save(feedback);
    res.status(201).json({
      message: "Feedback submitted successfully!",
      success: true
    });
  }
  async getAll(req, res) {
    const feedbacks = await this.feedbackService.getAll();
    res.status(200).json({
      success: true,
      data: feedbacks
    });
  }
};
var feedbackControllers_default = new FeedbackController(feedbackService_default);

// src/routes/feedbackRoute.ts
var router = Router();
router.post("/", (req, res) => feedbackControllers_default.create(req, res));
router.get("/", (req, res) => feedbackControllers_default.getAll(req, res));
var feedbackRoute_default = router;

// src/index.ts
var app = express();
var PORT = 3e3;
app.use(express.json());
app.get(
  "/",
  (req, res) => {
    res.json({
      message: "Welcome to the feedback form API!"
    });
  }
);
app.use("/api/feedback", feedbackRoute_default);
app.use((req, res) => {
  res.status(404).type("text").send("404 Not found");
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
