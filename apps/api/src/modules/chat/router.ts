import { Hono } from "hono";
import { getModel } from "../../utils/openai.js";
import { createCompletionStream } from "@anvia/core/completion";
import { createEventStream } from "@anvia/server";
import { prisma } from "../../utils/prisma.js";

export const chatRouter = new Hono()
  .post("/", async (c) => {
    const body = await c.req.json();

    console.log(body);

    const model = getModel();
    const stream = createCompletionStream(model, {
      messages: body.messages,
    });

    return createEventStream(stream, {
      format: "jsonl",
    });
  })
  .post("/:id", async (c) => {
    const jobId = c.req.param("id");
    const job = await prisma.job.findUnique({
      where: { id: jobId },
      select: { promptresult: true}
    });

    const body = await c.req.json();

    console.log(body);

    const model = getModel();
    const stream = createCompletionStream(model, {
      instructions: job?.promptresult ?? undefined,
      messages: body.messages,
    });

    return createEventStream(stream, {
      format: "jsonl",
    });
  })
