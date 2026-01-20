const blogRoutes = require('./src/routes/blogRoutes');
const errorHandler = require('./src/middleware/errorHandler');

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');

const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));
app.use('/api', blogRoutes);


// test route
app.get('/', (req, res) => {
  res.send('API is running');
});

// connect to MongoDB and start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error);
  });
app.use(errorHandler);
