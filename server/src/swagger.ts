import swaggerAutogen from "swagger-autogen";

const swagger = swaggerAutogen({
  openapi: "3.0.0",
});

const doc = {
  info: {
    title: "NextLevel Todo API",
    version: "1.0.0",
    description: "Todo API Documentation",
  },
  servers: [
    {
      url: "http://localhost:3001",
    },
  ],
};

await swagger("./src/swagger-output.json", ["./src/index.ts"], doc);