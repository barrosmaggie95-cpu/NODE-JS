import express from 'express';

const servidor = express();

const registro = [];    

servidor.get('/registro', (req, res) => {
    res.status(200).json(registro);
});

servidor.listen(3000, () => {
    console.log('sitema esta rodando em http://localhost:3000');
});
