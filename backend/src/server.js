import dns from 'node:dns';

dns.setServers(['8.8.8.8', '8.8.4.4']);

import 'dotenv/config';

const { default: app } = await import('./app.js');
const { connectDb } = await import('./config/db.js');

try {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing in .env');
  }

  await connectDb(process.env.MONGO_URI);

  console.log('MongoDB connected');

  const port = process.env.PORT || 3000;

  app.listen(port, () => {
    console.log(`API on http://localhost:${port}`);
  });

} catch (err) {
  console.error('Could not connect to MongoDB:', err.message);
  process.exit(1);
}