// PlatoX-API server using json-server
const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json"); // your mock data
const middlewares = jsonServer.defaults();

// Middlewares: logger, static, cors, no-cache
server.use(middlewares);

// Optional: prefix all routes with /api
server.use("/api", router);

// Start server
server.listen(3000, () => {
  console.log("✅ PlatoX-API is running on port 3000");
});

// Export for Vercel
module.exports = server;
