import { argv } from "./config/plugins/yargs.plgin";
import { ServerApp } from "./presentation/server-app";

// Function for initializing the application
(async () => {
  await main();
})();

async function main() {
  const {
    b: base,
    l: limit,
    s: showTable,
    d: destinationDir,
    n: fileName,
  } = argv;

  // Run the server application
  ServerApp.run({ base, destinationDir, limit, showTable, fileName });
}
