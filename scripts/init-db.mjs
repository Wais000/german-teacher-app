import { ensureSchema } from "../src/lib/db.js";

ensureSchema()
  .then(() => {
    console.log("✓ Database schema ready.");
    process.exit(0);
  })
  .catch((err) => {
    console.error("Database init failed:", err);
    process.exit(1);
  });
