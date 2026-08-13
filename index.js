const express = require('express');
const app = express();
const packages = require('./data/tour');
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/packages', (req, res) => {
  res.json(packages);
});
app.get('/packages/:id', (req, res) => {
  const packageId = parseInt(req.params.id);
  const selectedPackage = packages.find(item=> item.id === packageId);
  res.json(selectedPackage);
});
app.get('/packages/destination/:destination', (req, res) => {
  const destination = req.params.destination;
  const filteredPackages = packages.filter(item => item.destination.toLowerCase() === destination.toLowerCase());
  res.json(filteredPackages);
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});