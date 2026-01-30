import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/signify', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

// Test route
app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(5000, () => console.log('Server running on port 5000'));
