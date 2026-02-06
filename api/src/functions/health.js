const { app } = require("@azure/functions");

app.http("health", {
  methods: ["GET"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    return {
      status: 200,
      jsonBody: {
        status: "ok",
        timeUtc: new Date().toISOString(),
        version: "v1",
      },
    };
  },
});
