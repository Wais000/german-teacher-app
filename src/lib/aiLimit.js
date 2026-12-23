import { db } from "./db";
import { getContent } from "./content";
import { requestLang } from "./requestLang";

// AI requests each learner may make per day (UTC). Set AI_DAILY_LIMIT to change it.
const parsed = Number.parseInt(process.env.AI_DAILY_LIMIT, 10);
export const AI_DAILY_LIMIT = parsed >= 0 ? parsed : 20;

// Runs one AI request within the learner's daily limit. The slot is taken before
// the call, so parallel requests cannot exceed the limit, and given back if it fails.
export async function withAiLimit(userId, request) {
  const client = db();
  const today = new Date().toISOString().slice(0, 10);

  const taken = AI_DAILY_LIMIT > 0 && (await client.execute({
    sql: `INSERT INTO ai_usage (user_id, usage_date, requests) VALUES (?, ?, 1)
          ON CONFLICT(user_id, usage_date) DO UPDATE SET requests = requests + 1 WHERE requests < ?
          RETURNING requests`,
    args: [userId, today, AI_DAILY_LIMIT],
  })).rows.length > 0;

  if (!taken) {
    const err = new Error(getContent(requestLang()).ui.aiLimit.replace("{limit}", AI_DAILY_LIMIT));
    err.httpStatus = 429;
    throw err;
  }

  try {
    return await request();
  } catch (err) {
    await client.execute({
      sql: "UPDATE ai_usage SET requests = requests - 1 WHERE user_id = ? AND usage_date = ? AND requests > 0",
      args: [userId, today],
    });
    throw err;
  }
}
