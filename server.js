import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/common/config/db.js";
import { startApiPingJob } from "./src/common/config/cron.js";

const PORT = process.env.PORT || 5000;

const start = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
  });

  startApiPingJob({
    intervalMinutes: Number(process.env.CRON_INTERVAL_MINUTES || 2),
    baseUrl: process.env.CRON_PING_URL,
  });
};

start().catch((err) => {
  console.error("Failed to start the server", err);
  process.exit(1);
});
