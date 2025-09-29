// index.js

const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory card collection
let cards = [];
let nextId = 1;

// GET all cards
app.get('/cards', (req, res) => {
  res.json(cards);
});

// GET a specific card by ID
app.get('/cards/:id', (req, res) => {
  const card = cards.find(c => c.id === parseInt(req.params.id));
  if (!card) {
    return res.status(404).json({ message: 'Card not found' });
  }
  res.json(card);
});

// POST a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({ message: 'Suit and value are required' });
  }

  const newCard = {
    id: nextId++,
    suit,
    value,
  };

  cards.push(newCard);
  res.status(201).json(newCard);
});

// PUT to update a card
app.put('/cards/:id', (req, res) => {
  const { suit, value } = req.body;
  const card = cards.find(c => c.id === parseInt(req.params.id));

  if (!card) {
    return res.status(404).json({ message: 'Card not found' });
  }

  if (suit) card.suit = suit;
  if (value) card.value = value;

  res.json(card);
});

// DELETE a card
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = cards.findIndex(c => c.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Card not found' });
  }

  const deletedCard = cards.splice(index, 1);
  res.json(deletedCard[0]);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
