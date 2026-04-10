
const app = require('./app');
const env = require('./config/env');
const initDatabase = require('./database/init');
async function bootstrap() {
  try {
    await initDatabase();
    app.listen(env.PORT, () => {
      console.log(`   → http://localhost:${env.PORT}/api/health`);
      console.log(`   → Environment: ${env.NODE_ENV}\n`);
    });
  } catch (err) {
    console.error('[Server] Failed to start:', err.message);
    process.exit(1);
  }
}
bootstrap();
