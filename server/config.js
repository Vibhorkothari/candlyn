module.exports = {
  PORT: process.env.PORT || 5003,
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/candlyn',
  JWT_SECRET: process.env.JWT_SECRET || 'candlyn_secret_key',
  STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY,
  STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY,
  EMAIL_USER: process.env.EMAIL_USER,
  EMAIL_PASS: process.env.EMAIL_PASS
};
