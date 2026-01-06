const express = require('express');
const bodyParser = require('body-parser');

const { getStoredItems, storeItems } = require('./data/items');

const app = express();


app.use(bodyParser.json());

// CORS configuration
app.use((req, res, next) => {
  const allowedOrigins = [
    'http://localhost:5173', 
    'https://clone-client-myntra.vercel.app' 
  ];

  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// ================= ROUTES =================

app.get('/items', async (req, res) => {
  const storedItems = await getStoredItems();
  res.json({ items: storedItems });
});

app.get('/items/:id', async (req, res) => {
  const storedItems = await getStoredItems();
  const item = storedItems.find((item) => item.id === req.params.id);
  res.json({ item });
});

app.post('/items', async (req, res) => {
  const existingItems = await getStoredItems();
  const itemData = req.body;

  const newItem = {
    ...itemData,
    id: Math.random().toString(),
  };

  const updatedItems = [newItem, ...existingItems];
  await storeItems(updatedItems);

  res.status(201).json({
    message: 'Stored new item.',
    item: newItem,
  });
});

//  Render compatible port
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
