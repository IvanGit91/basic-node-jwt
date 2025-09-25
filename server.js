const express = require('express');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const { verifyToken } = require('./middleware/auth');

// Validate environment variables
if (!process.env.JWT_SECRET) {
    console.error('Error: JWT_SECRET is not defined in .env file');
    process.exit(1);
}

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/api', (req, res) => {
    res.json({
        message: "Hey, hello! Welcome to my API service"
    });
});

app.post('/api/login', (req, res) => {
    // For demo purposes, we're using hardcoded user data
    const user = {
        id: 1,
        username: 'demo',
        email: 'demo@demo.com'
    };

    try {
        // Create JWT token with 15 minutes expiration (more reasonable than 1 minute)
        const token = jwt.sign(
            { user },
            process.env.JWT_SECRET,
            { expiresIn: '15m' }
        );

        res.json({
            token,
            message: 'Login successful'
        });
    } catch (error) {
        console.error('Token generation error:', error);
        res.status(500).json({
            error: 'Internal server error during token generation'
        });
    }
});

app.get('/api/profile', verifyToken, (req, res) => {
    // User data is already attached to req.user by verifyToken middleware
    res.json({
        message: 'My profile',
        user: req.user
    });
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        error: 'Internal server error'
    });
});

// 404 handler for undefined routes
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

const PORT = process.env.PORT || 3100;
app.listen(PORT, () => {
    console.log(`Server started on port: ${PORT}`);
});