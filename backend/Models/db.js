const mongoose = require('mongoose');
const dbURI = process.env.DB_URI || 'mongodb://localhost:27017/auth-db';

mongoose.connect(dbURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('Database connection successful');
})
.catch((err) => {
  console.error('Database connection error:', err);
});
// module.exports = app;