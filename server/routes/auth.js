const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const usersRoutes = require('./routes/users');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());


app.use('/api/users', usersRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));