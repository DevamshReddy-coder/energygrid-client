// src/index.js

const { BATCH_SIZE, RATE_LIMIT_MS } = require("./config");
const { createBatches } = require("./batcher");
const { fetchDeviceData } = require("./api");
const { sleep } = require("./limiter");

async function main() {
  console.log("Starting EnergyGrid Data Aggregator...\n");

  // 1. Generate 500 serial numbers
  const serialNumbers = Array.from({ length: 500 }, (_, i) =>
    `SN-${String(i).padStart(3, "0")}`
  );

  // 2. Create batches of 10
  const batches = createBatches(serialNumbers, BATCH_SIZE);

  const allResults = [];

  // 3. Process batches one by one
  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    console.log(`Fetching batch ${i + 1}/${batches.length}...`);

    try {
      const response = await fetchDeviceData(batch);
      allResults.push(...response.data);
      console.log(`✔ Batch ${i + 1} success`);
    } catch (error) {
      console.error(`✖ Batch ${i + 1} failed`, error.message);
    }

    // 4. Respect rate limit (1 request/sec)
    await sleep(RATE_LIMIT_MS);
  }

  // 5. Final summary
  console.log("\nFetch completed!");
  console.log(`Total devices fetched: ${allResults.length}`);

  const offlineCount = allResults.filter(
    (device) => device.status === "Offline"
  ).length;

  console.log(`Offline devices: ${offlineCount}`);
}

main();
