# EnergyGrid Data Aggregator

## Overview
This project is a Node.js client application that fetches real-time telemetry data for 500 solar inverter devices from a legacy EnergyGrid API while strictly respecting imposed rate-limiting and security constraints.

The goal is to reliably aggregate data under production-like limitations without violating API rules.

---

## API Constraints
The backend enforces the following strict rules:

- **Rate Limit:** 1 request per second
- **Batch Size:** Maximum 10 devices per request
- **Security:** Each request must include a custom MD5 signature  
  `MD5(URL + Token + Timestamp)`

---

## Approach
- Generated 500 serial numbers (`SN-000` to `SN-499`)
- Split the serial numbers into batches of 10
- Processed batches sequentially (one request per second)
- Generated a valid cryptographic signature for every request
- Aggregated all device responses into a single result set
- Displayed a final summary after completion

This approach guarantees correctness while maximizing throughput within the allowed limits.

---

## Project Structure
energygrid-client/
├── src/
│ ├── index.js # Main execution logic
│ ├── api.js # API communication
│ ├── signer.js # Signature generation
│ ├── batcher.js # Batch creation logic
│ ├── limiter.js # Rate limiting utility
│ └── config.js # Configuration constants
├── package.json
└── README.md

---

## How to Run

### 1. Start the Mock API
Ensure the mock backend is running separately:
node server.js

The API should be available at:
http://localhost:3000

---

### 2. Run the Client
From the project root:
node src/index.js

---

## Output
After execution, the program prints:
- Total number of devices fetched
- Number of offline devices detected

Example:
Total devices fetched: 500
Offline devices: 57

---

## Notes
- Requests are strictly sequential to avoid rate-limit violations
- No external rate-limiting libraries were used
- Code is modular for clarity and maintainability
