import express from 'express';
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send({'message': 'Hello from server v1.0.0\n'});
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});