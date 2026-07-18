import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";

import swaggerDocument from "./swagger-output.json" with { type: "json" };


import AuthRouter from "./auth/auth.route.js";
import Collectionrouter from "./collection/collection.route.js"

const app = express();
app.use(cors());

app.use(express.json());

app.use('/auth', AuthRouter);
app.use('/collection', Collectionrouter);

// swagger api
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerDocument)
);

app.listen(3001, ()=>{
    console.log("the server is started");
})