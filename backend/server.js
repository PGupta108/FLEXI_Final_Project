const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
const app = express();

//Connect Mongodb
connectDB();


app.use(cors());
app.use(express.json());

//
app.use('/api/auth', require('./routes/authRoutes'));
const authMiddleware = require('./middleware/authMiddleware');


app.get('/api/home', authMiddleware, (req, res) => {
  res.json({
    message: `Welcome to your Invoice Generator home, ${req.user.name}!`,
    user: {
      id: req.user.id,
      name: req.user.name,
      email: req.user.email
    },
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));