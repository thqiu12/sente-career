import { COMPANY } from "../lib/company";
import { launchBlockers } from "../lib/launch-check";

const blockers = launchBlockers(COMPANY);
if (blockers.length) {
  console.error("上线阻塞项：");
  for (const b of blockers) console.error(` - ${b}`);
  process.exit(1);
}
console.log("没有上线阻塞项");
