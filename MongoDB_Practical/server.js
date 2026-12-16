
const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello! My Node.js server is running.');
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
