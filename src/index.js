const app = require('./app');

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Todo API server running on http://localhost:${PORT}`);
});