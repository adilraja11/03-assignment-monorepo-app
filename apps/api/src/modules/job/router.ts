import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { CreateJobSchema } from "./schema.js";
import { prisma } from "../../utils/prisma.js";
import { jobApplicationTrackerQueue } from "../../config/queue.js";

export const jobRouter = new Hono()
  .get("/", async (c) => {
    const jobs = await prisma.job.findMany({
      select: {
        id: true,
        jobTitle: true,
        company: true,
        location: true,
      },
    });
    return c.json({ message: "Jobs fetched successfully", data: jobs });
  })
  .get("/:id", async(c) => {
    const jobId = c.req.param("id");
    const jobDetail = await prisma.job.findUnique({
      where: { id: jobId },
    });
    return c.json({ message: "Job detail fetched successfully", data: jobDetail });
  })
  .post("/", zValidator("json", CreateJobSchema), async (c) => {
    const body = c.req.valid("json");
    const { jobTitle, description, company, location, qualifications } = body;

    const newJob = await prisma.job.create({
      data: {
        id: crypto.randomUUID(),
        jobTitle,
        description,
        company,
        location,
        qualifications,
      }
    });

    await jobApplicationTrackerQueue.add("job", newJob)

    return c.json({ message: "Job prompt result is being processed", data: newJob });
  });
