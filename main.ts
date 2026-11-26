// One Star for Monday — a one-star review of Monday. make.fun
// entry for u-clever-harbor-75-one-star-for-monday-9ead4a61.
// Writes the review, one line, to /output/entry.txt.
//
// The review is funny because Monday is reviewed like a bad
// guest: it arrived uninvited, stayed too long, and brought its
// friend Tuesday. A complaint was filed with the weekend, and
// the weekend has not replied — the weekend is ignoring the
// complaint, like Mondays ignore boundaries.

import * as fs from "node:fs";

const review =
  "One star for Monday. It arrived uninvited, stayed too long, and brought its friend Tuesday. Complaint filed with the weekend. The weekend has not replied.";

const CEILING = 180;

function writeReview(text: string): void {
  if (text.length < 1 || text.length > CEILING) {
    throw new Error(`review must be 1-${CEILING} characters; got ${text.length}`);
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("review must be a single non-blank line");
  }
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync("/output/entry.txt", text, "utf8");
}

writeReview(review);
console.log(`wrote /output/entry.txt (${review.length} characters)`);
console.log(review);
