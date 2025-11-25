const express = require('express');
const app = express();
app.use(express.json());

// GET all loans
app.get('/api/loans', (req, res) => {
  res.json({ message: 'Fetching all loans' });
});

// GET a specific loan by ID
app.get('/api/loans/:id', (req, res) => {
  const loanId = req.params.id;
  res.json({ message: `Fetching loan ${loanId}` });
});

// POST - Create a new loan
app.post('/api/loans', (req, res) => {
  const loanData = req.body;
  res.json({ message: 'Loan created', data: loanData });
});

// PUT - Update a loan
app.put('/api/loans/:id', (req, res) => {
  const loanId = req.params.id;
  const updatedData = req.body;
  res.json({ message: `Loan ${loanId} updated`, data: updatedData });
});

// DELETE - Delete a loan
app.delete('/api/loans/:id', (req, res) => {
  const loanId = req.params.id;
  res.json({ message: `Loan ${loanId} deleted` });
});

// Start server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});