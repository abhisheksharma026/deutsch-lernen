// Cache busting for a site with no build step.
//
// GitHub Pages serves index.html with a short cache and an ETag, so the HTML
// revalidates on every visit. The assets it pulls in do not: they come back
// with a ten-minute max-age and then sit in the browser cache indefinitely for
// anyone who already has the page open. The result is a deploy that is live on
// the server but invisible in the browser.
//
// So every local asset reference in index.html carries ?v=<hash of that file>.
// Change a file and its URL changes with it, which forces exactly one refetch
// of exactly that file. Files that did not change keep their URL and stay
// cached.
//
//   node scripts/stamp.js          rewrite the stamps in place
//   node scripts/stamp.js --check  exit 1 if any stamp is stale (used by CI)

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const root = path.join(__dirname, "..");
const page = path.join(root, "index.html");
const check = process.argv.includes("--check");

const ATTR = /\b(src|href)="([^"]+)"/g;
const local = url => !/^(?:[a-z]+:)?\/\//i.test(url) && !url.startsWith("#") && !url.startsWith("data:");

const hash = file => crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex").slice(0, 8);

const before = fs.readFileSync(page, "utf8");
const missing = [];

const after = before.replace(ATTR, (whole, attr, url) => {
  if (!local(url)) return whole;
  const bare = url.split("?")[0];
  const file = path.join(root, bare);
  if (!fs.existsSync(file)) { missing.push(bare); return whole; }
  return `${attr}="${bare}?v=${hash(file)}"`;
});

if (missing.length) {
  for (const m of missing) console.error(`error: index.html references a file that does not exist: ${m}`);
  process.exit(1);
}

const stamped = (after.match(/\?v=[0-9a-f]{8}"/g) || []).length;

if (after === before) {
  console.log(`${stamped} asset stamps up to date`);
  process.exit(0);
}

if (check) {
  console.error("error: asset stamps in index.html are stale. Run: node scripts/stamp.js");
  process.exit(1);
}

fs.writeFileSync(page, after);
console.log(`${stamped} asset stamps updated`);
