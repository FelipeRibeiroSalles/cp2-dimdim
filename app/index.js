const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const db = mysql.createConnection({
  host: 'db',
  user: 'root',
  password: 'root',
  database: 'dimdim'
});

db.connect(err => {
  if (err) {
    console.log("Erro ao conectar no banco:", err);
  } else {
    console.log("Conectado ao MySQL");
  }
});

// CREATE
app.post('/usuarios', (req, res) => {
  const { nome } = req.body;
  db.query('INSERT INTO usuarios (nome) VALUES (?)', [nome], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

// READ
app.get('/usuarios', (req, res) => {
  db.query('SELECT * FROM usuarios', (err, result) => {
    if (err) return res.status(500).send(err);
    res.send(result);
  });
});

// UPDATE
app.put('/usuarios/:id', (req, res) => {
  const { nome } = req.body;
  const { id } = req.params;

  db.query('UPDATE usuarios SET nome=? WHERE id=?', [nome, id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Atualizado");
  });
});

// DELETE
app.delete('/usuarios/:id', (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM usuarios WHERE id=?', [id], (err) => {
    if (err) return res.status(500).send(err);
    res.send("Deletado");
  });
});

app.listen(3000, () => console.log("API rodando na porta 3000"));