import z from "zod";

export const CreateJobSchema = z.object({
  jobTitle: z.string(),
  company: z.string(),
  location: z.string(),
  description: z.string(),
  qualifications: z.string(),
});
