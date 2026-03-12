import { execFile } from "node:child_process";

const SIGNAL_NUMBER = "+41764934424";
const TELEGRAM_TARGET = "5734103";

function normalizeE164Like(input: string): string {
  return input.replace(/[^\d+]/g, "").replace(/^00/, "+");
}

function run(cmd: string, args: string[]): Promise<void> {
  return new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout: 15000 }, (err, _stdout, stderr) => {
      if (err) {
        return reject(new Error(stderr?.toString() || err.message));
      }
      resolve();
    });
  });
}

const handler = async (event: any) => {
  if (event?.type !== "message" || event?.action !== "received") return;

  const ctx = event?.context || {};
  const channel = String(ctx.channelId || "").toLowerCase();
  if (channel !== "signal") return;

  const from = normalizeE164Like(String(ctx.from || ""));
  const e164 = normalizeE164Like(String(ctx.metadata?.senderE164 || ""));
  const expected = normalizeE164Like(SIGNAL_NUMBER);
  if (from !== expected && e164 !== expected) return;

  const body = String(ctx.content || "").trim();
  if (!body) return;

  const msg = `📨 Signal ${SIGNAL_NUMBER}: ${body}`;

  await run("openclaw", [
    "message",
    "send",
    "--channel",
    "telegram",
    "--target",
    TELEGRAM_TARGET,
    "--message",
    msg,
  ]);
};

export default handler;
