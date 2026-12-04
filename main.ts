import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The headline from crypto's last day: Satoshi's wallet — the one concrete
// artifact every crypto obituary would lead with — finally moves, and the
// punchline is that there is nobody left on the other side of the trade.
// "No one left to sell to" is the market-death joke: the last buyer is gone.
const HEADLINE =
  "Satoshi's Wallet Finally Moves — 17 Years Later, and There's No One Left to Sell To";

function main(): void {
  if (HEADLINE.length < 1 || HEADLINE.length > 200) {
    console.error(
      `headline must be 1-200 characters, got ${HEADLINE.length}`,
    );
    process.exit(1);
  }
  if (HEADLINE.trim().length === 0) {
    console.error("headline must not be only whitespace");
    process.exit(1);
  }
  if (/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(HEADLINE)) {
    console.error("headline must not contain control characters");
    process.exit(1);
  }
  if (HEADLINE.includes("\n") || HEADLINE.includes("\r")) {
    console.error("headline must be a single line");
    process.exit(1);
  }
  // Must survive a UTF-8 round-trip byte for byte.
  if (Buffer.from(HEADLINE, "utf8").toString("utf8") !== HEADLINE) {
    console.error("headline is not valid UTF-8 text");
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), HEADLINE, "utf8");
}

main();
