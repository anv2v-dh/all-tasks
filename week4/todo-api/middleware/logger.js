// custom middleware for logging every request that hits the server
// learned this is called "application-level middleware" since we mount it with app.use()

export function requestLogger(req, res, next) {
  const start = Date.now();
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${req.method} ${req.originalUrl}`);

  // 'finish' event fires once the response actually gets sent back to client
  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`  -> ${res.statusCode} (${duration}ms)`);
  });

  next(); // gotta call this or the request just hangs forever
}
