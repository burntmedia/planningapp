import app from './app';
import { ENV } from './config/env';
import prisma from './prisma';

const port = Number(ENV.port);

const start = async () => {
  try {
    await prisma.$connect();
    app.listen(port, () => console.log(`API listening on port ${port}`));
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

start();
