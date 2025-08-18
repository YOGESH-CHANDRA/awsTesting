import dotenv from "dotenv";
import app from "./app.js";
import connectDatabase from "./utils/db.js";
import cluster from "cluster";
import os from "os";

dotenv.config({});

const port = process.env.PORT || 3000;

if (cluster.isMaster) {
  // Master process
  const numCPUs = os.cpus().length;
  console.log(`Master ${process.pid} is running`);
  console.log(`Forking for ${numCPUs} CPUs...`);

  // Fork workers
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }

  // Restart worker if it dies
  cluster.on("exit", (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Restarting...`);
    cluster.fork();
  });
} else {
  connectDatabase()
    .then(() =>
      app.listen(port, () => {
        console.log(`Server is running on port No: ${port}`);
        console.log(`Worker ${process.pid} started`);
      })
    )
    .catch(() => console.log(`Data Base conection exrror`));
}
