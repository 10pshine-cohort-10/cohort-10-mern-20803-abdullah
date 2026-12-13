const pino = require('pino');

// Create logger instance with configuration
const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  transport: {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
      messageFormat: '{levelLabel} - {msg}'
    }
  },
  base: {
    env: process.env.NODE_ENV || 'development'
  },
  timestamp: () => `,"time":"${new Date().toISOString()}"`
});

module.exports = logger;
