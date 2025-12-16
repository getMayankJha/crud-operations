const express = require ('express');
const app = express();

app.use(express.json());

let database = [
    {id : 1, name : 'Mayank Jha', age : 25},
    {id : 2, name : 'Pankaj Sharma', age : 24}
];


app.post('/user', (req, res) => {
    const newUser = {
        id : database.length + 1,
        name : req.body.name,
        age : req.body.age
    };
    database.push(newUser);
    res.status(201).json(newUser);
});

app.get('/user', (req, res) => {
    res.json(database);
});

app.get('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = database.find(u => u.id === userId);
    if (user){
        res.json(user);
    } else {
        res.status(404).json({message : 'User not found' });
    }
})


app.put('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = database.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }
    if (req.body.name !== undefined) {
        user.name = req.body.name;
    }
    if (req.body.age !== undefined) {
        user.age = req.body.age;
    }
    res.json(user);
});



app.delete('/user/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = database.findIndex(u => u.id === userId);
    if (userIndex !== -1) {
        const deletedUser = database.splice(userIndex, 1);
        res.json(deletedUser);
    } else {
        res.status(404).json({ message: 'User not found'})
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})


