
⇘
const express = require('express');
const app = express();
const bodyParser = require('body-parser');

app.use(bodyParser.json());

var data = [
  { name: 'John', age: 20 },
  { name: 'Jane', age: 21 },
  { name: 'Mary', age: 22 }
];

app.get('/', (req, res) => {
  res.json(data);
});

app.post('/', (req, res) => {
  data.push(req.body);
  res.json(data);
});

app.patch('/:index', (req, res) => {
  data[req.params.index] = req.body;
  res.json(data);
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});⇖
