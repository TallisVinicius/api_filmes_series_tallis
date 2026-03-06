const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("API de Filmes");
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});

const filmes = [
  {
    id: 1,
    titulo: "O poderoso Chefão",
    genero: "Drama",
  },

  {
    id: 2,
    titulo: "Interestelar",
    genero: "Ficção",
  },

  {
    id: 3,
    titulo: "Velozes e furiosos 5",
    genero: "Ação",
  },

  {
    id: 4,
    titulo: "Missão Impossivel",
    genero: "Ação",
  },

  {
    id: 5,
    titulo: "As branquelas",
    genero: "Comedia",
  },

  {
    id: 6,
    titulo: "Até que a sorte nos separe",
    genero: "Comedia",
  },

  {
    id: 7,
    titulo: "Oblivion",
    genero: "Ficção",
  },
];

app.get("/filmes", (req, res) => {
  res.json(filmes);
});

app.get("/filmes/:id", (req, res) => {
  const idQueFoiPegoNaURL = Number(req.params.id);

  const filmeEncontrado = filmes.find(
    (filmes) => filmes.id === idQueFoiPegoNaURL,
  );

  res.json(filmeEncontrado);
});

app.post("/filmes", (req, res) => {
  const novoFilme = {
    id: filmes.length + 1,

    titulo: req.body.titulo,
    genero: req.body.genero
  };

  filmes.push(novoFilme);

 res.send(`O filme ${novoFilme.titulo} foi adicionado na lista.`)

});



const series = [
  {
    id: 1,
    titulo: "Stranger Things",
    genero: "Ficção Científica",
  },
  {
    id: 2,
    titulo: "Friends",
    genero: "Comédia",
  },
  {
    id: 3,
    titulo: "O Mentalista",
    genero: "Drama",
  },
];


app.get("/series", (req, res)=>{
    res.send(series);
});


app.post("/series", (req, res) => {
  const novaSerie = {
    id: series.length + 1,

    titulo: req.body.titulo,
    genero: req.body.genero
  };

  series.push(novaSerie);

 res.send(`A serie ${novaSerie.titulo} foi adicionado na lista.`)

});