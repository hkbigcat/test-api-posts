const express = require('express');
const app = express();
const port= 3001;

// Middleware to parse JSON bodies
app.use(express.json());

// Listen for POST requests on /api/posts
app.post('/api/posts', (req, res) => {

console.log('Received POST request with body:', req.body);

  const { id, name, location, rssi, tid, count } = req.body;

  // Check if fields are provided
  //if (!id || !name) {
  //    return res.status(400).json({ error: 'update: Both id and name are required' });
  //}

  // Process data or save to database
  console.log(`Received ID: ${id}, Name: ${name}, Location: ${location}, RSSI: ${rssi}, TID: ${tid}, Count: ${count}`);

  // Send back success response
  res.status(201).json({
    message: 'Post created successfully',
    data: { id, name }
  });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server listening on port ${port}`);
});
