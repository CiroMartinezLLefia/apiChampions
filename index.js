import express from 'express';
import routerEquipos from './rutas/equipos.js';
import dotenv from "dotenv";
import cors from 'cors';

const app = express();
app.use(cors())
dotenv.config()

// middleware para rutas
app.use("/api/equipos", routerEquipos)

app.get("/", (req, res) => {
    res.send("API DE LA REMONTADA VISCA CATALUNYA LLIURE")
    console.log("PETICION RUEDA", process.env.EJEMPLO)
})

/*app.get("/api/equipos", (req, res) =>{
    console.log("PETICION DE EQUIPOS RECIBIDA")
    res.json({
        mensaje: "Lista de equipos",
        equipos: []
    })
})*/

// levantar el servidor
app.listen(3000, () => {
    console.log("RUEDA EL SERVER 3000")
})