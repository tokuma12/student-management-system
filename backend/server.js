const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const studentRoutes = require('./routes/studentRoutes');

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

// Database walqabsiisuu
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB walqabateera!'))
  .catch(err => console.error('Dogoggora Database:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server port ${PORT} irratti hojjechaa jira`));