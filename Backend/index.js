require('dotenv').config();

const express = require('express');
const cookieParser = require('cookie-parser');

const { connectDB } = require('./connection');
const authRouter = require('./routes/authRoute');
const userRouter = require('./routes/userRoute');
const bucketCollectionRouter = require('./routes/bucketCollectionRoute');
const bucketRouter = require('./routes/bucketRoute');

const protect = require('./middlewares/authMiddleware');

const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

const PORT = 8000
const cors = require('cors');
connectDB().then(() => console.log('MongoDB connected successfully')).catch(err => console.error('MongoDB connection error:', err));

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5174",
    credentials: true
}));

app.use(cookieParser());

app.use('/api/auth', authRouter)

app.use('/api/users', protect, userRouter)
app.use('/api/bucket-collections', protect, bucketCollectionRouter)
app.use('/api/collections/:collectionId/buckets', protect, bucketRouter)

app.listen(PORT, () => {
        console.log(`Server running at port ${PORT}`)
})
    