const express = require('express');
const db = require('./db/config');
const cors = require('cors');
const Account = require('./models/Account');

const app = express();

app.use(cors());

app.use(express.json());

app.get('/api/accounts',async (req, res) => {
    const accounts = await Account.find()
    res.json(accounts)
})

app.post('/api/accounts', async (req, res) => {
    console.log(req.body)
    try {
        const account = new Account(req.body);
        await account.save();
        res.status(201).json(account);
    }catch (e){
       res.status(400).json({message: e.message})
    }
})

app.get('/api/accounts/:id', async (req, res) => {
    try {
        const account = await Account.findById(req.params.id);
        res.status(200).json(account);
    }catch (e) {
        res.status(404).json({message: e.message})
    }
})

app.put('/api/accounts/:id', async (req, res) => {
    try {
        const account = await Account.findById(req.params.id);

        if (!account) {
            return res.status(404).json({ message: 'Account not found' });
        }

        account.name = req.body.name;
        account.deposit = req.body.deposit;
        account.cCard = req.body.cCard;

        await account.save();

        res.json(account);
    } catch (e) {
        res.status(400).json({ message: e.message });
    }
});

app.listen(3000, () => console.log('Server is running on port 3000'));