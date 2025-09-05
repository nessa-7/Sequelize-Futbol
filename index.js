const express = require('express');
const { Campeonato } = require('./models');
const { Equipo } = require('./models');
const { Jugador } = require('./models');
const { Partido } = require('./models');

const app = express();
app.use(express.json());

app.post('/campeonato', async (req, res) => {
    try{
        const campeonato = await Campeonato.create(req.body);
        res.json(campeonato);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
});

app.post('/equipo', async (req, res) => {
    try{
        const equipo = await Equipo.create(req.body);
        res.json(equipo);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
});

app.post('/jugador', async (req, res) => {
    try{
        const jugador = await Jugador.create(req.body);
        res.json(jugador);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
});

app.post('/partido', async (req, res) => {
    try{
        const partido = await Partido.create(req.body);
        res.json(partido);
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
});


app.listen(3000, () => {
    console.log(`Servidor ejecutando en http://localhost:3000`)
})