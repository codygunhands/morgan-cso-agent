import Fastify from 'fastify';

const fastify = Fastify({ logger: true });

// Global error handler
fastify.setErrorHandler((error, request, reply) => {
  fastify.log.error({
    err: error,
    url: request.url,
    method: request.method,
  }, 'Unhandled error');
  
  const statusCode = error.statusCode || 500;
  const message = error.message || 'Internal server error';
  
  reply.status(statusCode).send({
    error: message,
    message: (process.env.NODE_ENV === 'development' || process.env.LOG_LEVEL === 'debug') ? error.message : undefined,
  });
});

// Health check endpoint
fastify.get('/healthz', async (request, reply) => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '8080');
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`🚀 Server listening on port ${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
