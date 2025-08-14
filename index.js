const express = require('express');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'app')));

const PORT = 0;
const server = app.listen(PORT, () => {
    const REALPORT = server.address().port;
    console.log(`thanks for locally hosting "Mojidle"!`);
    console.log(`feel free to star this repository. when i mean feel free, i actually mean i'm forcing you to.\n`);
    console.log(`the website is now running on http://localhost:${REALPORT}, congratulations!`)
})