const express = require('express');
const app = express();
const fs = require('fs');
app.use(express.static('public'));
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});
app.get('/api_data', (req, res) => {
    fs.readFile(__dirname + '/db.json', (err, data) => {
        if (err) {
            res.send('Erro em módulo do node ao ler arquivo!');
        } else {
            res.json(JSON.parse(data));
        };
    });
});
app.listen(3000, (error) => {
    if (error) {
        console.log('Erro ao iniciar o servidor:', error);
    } else {
        console.log('Servidor rodando na porta 3000');
    };
});