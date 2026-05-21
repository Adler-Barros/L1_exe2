
const express = require('express');
const router = express.Router();

// Rota para exibir a página inicial
router.get(`/`, (req, res) => {
    res.render(`pages/index`, { resultado: null})
});

//rota para processar o número enviado
router.post(`/verificar`, (req, res) => {
    const number = parseInt(req.body.numero);
    const days = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];

    let mensagem;

    //Lógica: Arrays começam no índice 0, por isso usamos (number - 1)
    if (number >= 1 && number <= 7) {
        mensagem = `O dia conrrespondente é: ${days[number - 1]}`; 
    } else {
        mensagem = `Valor inválido`;
    }

    res.render(`pages/index`, {resultado: mensagem})
})
module.exports = router