import { Queue } from "bullmq";
import { connection, JOB_APPLICATION_TRACKER_QUEUE_NAME } from "./queue-connection.js";

export const jobApplicationTrackerQueue = new Queue(JOB_APPLICATION_TRACKER_QUEUE_NAME, {
  connection: connection,
});
