const app = require('./app');
const config = require('./config');

const PORT = process.env.PORT || config.port || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  console.log(`🩺 Health check available at http://localhost:${PORT}/health`);
});