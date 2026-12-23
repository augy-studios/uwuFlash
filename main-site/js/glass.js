// What is liquid glass here: the edge tray, the toast, the update bar and the
// windows. The preview and panels are content, so they stay plain.

import { startGlass } from "./glass-page.js";

startGlass({
  lens: [".glass-btn", ".tray-tab", ".toast", ".update-notice", ".modal"],
});
