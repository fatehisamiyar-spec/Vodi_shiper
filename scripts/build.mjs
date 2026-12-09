// build.mjs — deploy build step for Prisma Compute.
// The application itself is Python and is not built by npm; this step only
// checks that the deploy's source files are present so a broken checkout
// fails at build time rather than at run time.
import { access } from "node:fs/promises";

const required = ["app.py", "main.py", "requirements.txt", "server.mjs"];
for (const file of required) {
  try {
    await access(file);
  } catch {
    console.error(`build: missing required file: ${file}`);
    process.exit(1);
  }
}
console.log("build: ok");
