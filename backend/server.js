const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./db');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/auth');
const aiRoutes = require('./routes/ai');
const questionnaireRoutes = require('./routes/questionnaire');

app.use('/auth', authRoutes);
app.use('/ai', aiRoutes);
app.use('/questionnaire', questionnaireRoutes);

// Add a root route to respond to `/`
app.get('/', (req, res) => {
  res.send('Backend is running!');
});

// Connect to MongoDB (non-blocking)
db.connect(process.env.MONGO_URI);

// Health endpoint
app.get('/health', (req, res) => {
  const dbStatus = db.isConnected() ? 'connected' : 'disconnected';
  res.json({ status: 'ok', db: dbStatus });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));