const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const port = 3000;

// URL de conexión → usamos el nombre del contenedor "mongo"
const url = "mongodb://root:example@mongo:27017";
const client = new MongoClient(url);

app.get("/", async (req, res) => {
  try {
    await client.connect();
    const db = client.db("testdb");
    const collection = db.collection("messages");

    // Insertar un documento de prueba
    await collection.insertOne({ text: "Hola desde Node + Mongo en Docker" });

    // Leer documentos
    const docs = await collection.find().toArray();

    res.json(docs);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

app.listen(port, () => {
  console.log(`Servidor Node escuchando en http://localhost:${port}`);
});
