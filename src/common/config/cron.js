export const buildCronExpression = (intervalMinutes = 2) =>
  `*/${intervalMinutes} * * * *`;

export const startApiPingJob = ({ intervalMinutes = 2, baseUrl } = {}) => {
  if (process.env.CRON_ENABLED === "false") {
    console.log("API ping cron job disabled");
    return null;
  }

  const resolvedBaseUrl =
    baseUrl ||
    process.env.CRON_PING_URL ||
    process.env.APP_URL ||
    "http://127.0.0.1:5000";
  const targetUrl = new URL("/", resolvedBaseUrl).toString();
  const intervalMs = Math.max(intervalMinutes * 60 * 1000, 60 * 1000);

  console.log(
    `Starting API ping job every ${intervalMinutes} minute(s) -> ${targetUrl}`,
  );

  const timer = setInterval(async () => {
    try {
      const response = await fetch(targetUrl, {
        method: "GET",
        headers: {
          "User-Agent": "product-api-cron",
        },
      });

      if (!response.ok) {
        console.warn(`API ping failed with status ${response.status}`);
        return;
      }

      console.log(`API ping succeeded at ${new Date().toISOString()}`);
    } catch (error) {
      console.error("API ping failed", error);
    }
  }, intervalMs);

  timer.unref();
  return timer;
};
