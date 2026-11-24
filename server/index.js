
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const UserModel = require('./models/Users');

const app = express();

app.use(cors({
    origin: [
        'https://mern-1mtk-hoaksu0x1-travel-tou.vercel.app',
        'https://mern-1mtk.vercel.app'
    ],
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    credentials: true
}));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("MongoDB Error:", err.message));


app.get('/', (req, res) => {
    UserModel.find({})
        .then(users => res.json(users))
        .catch(err => res.json(err));
});


app.get('/getUser/:id', (req, res) => {
    const id = req.params.id;

    UserModel.findById(id)
        .then(user => res.json(user))
        .catch(err => res.json(err));
});


app.put('/updateUser/:id', (req, res) => {
    const id = req.params.id;

    UserModel.findByIdAndUpdate(id, {
        name: req.body.name,
        email: req.body.email,
        age: req.body.age
    }, { new: true })
        .then(user => res.json(user))
        .catch(err => res.json(err));
});


app.delete('/deleteUser/:id', (req, res) => {
    const id = req.params.id;

    UserModel.findByIdAndDelete(id)
        .then(result => res.json(result))
        .catch(err => res.json(err));
});


app.post('/createUser', (req, res) => {
    UserModel.create(req.body)
        .then(user => res.json(user))
        .catch(err => res.json(err));
});

if (require.main === module) {
    app.listen(3001, () => {
        console.log("Server is Running");
    });
}

module.exports = app;
