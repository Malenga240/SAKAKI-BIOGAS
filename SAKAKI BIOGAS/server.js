const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
        .catch(err => console.error('❌ MongoDB Connection Error:', err));

        // User Schema
        const userSchema = new mongoose.Schema({
            fullName: String,
                email: String,
                    phone: String,
                        location: String,
                            referral: String,
                                createdAt: { type: Date, default: Date.now }
                                });

                                const User = mongoose.model('User', userSchema);

                                // Signup Route
                                app.post('/api/signup', async (req, res) => {
                                    try {
                                            const newUser = new User(req.body);
                                                    await newUser.save();
                                                            res.status(201).json({ message: "✅ Account created successfully!" });
                                                                } catch (error) {
                                                                        res.status(500).json({ message: "❌ Error saving data" });
                                                                            }
                                                                            });

                                                                            // Get All Users (Dashboard)
                                                                            app.get('/api/users', async (req, res) => {
                                                                                try {
                                                                                        const users = await User.find().sort({ createdAt: -1 });
                                                                                                res.json(users);
                                                                                                    } catch (error) {
                                                                                                            res.status(500).json({ message: "Server error" });
                                                                                                                }
                                                                                                                });

                                                                                                                const PORT = 5000;
                                                                                                                app.listen(PORT, () => {
                                                                                                                    console.log(`🚀 Server running on http://localhost:${PORT}`);
                                                                                                                    });