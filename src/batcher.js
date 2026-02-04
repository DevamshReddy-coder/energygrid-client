// src/batcher.js

function createBatches(items, batchSize) {
  const batches = [];

  for (let i = 0; i < items.length; i += batchSize) {
    batches.push(items.slice(i, i + batchSize));
  }

  return batches;
}

module.exports = { createBatches };
