export default {
  dialect: 'postgresql',
  schema: './shared/schema.js',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
  out: './migrations',
};
