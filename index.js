import express from "express";
import { dbConnection } from "./db.connection.js";
import enviosRouter from "./envios.router.js";
import { errorHandler } from "./error.handler.js";

const app = express();
const port = 3000;

dbConnection().catch((err) => console.log(err));

app.use(express.json());

app.use("/envio", enviosRouter);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
