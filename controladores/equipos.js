const equipos = [
    {
        id: 1, nombre: "Real Madrid"
    },
    {
        id: 2, nombre: "Barcelona"
    },
    {
        id: 3, nombre: "Atletico de Madrid"
    }
]


export function leerEquipos(req, res) {
    console.log("PETICION RECIBIDA A API EQUIPOS")
    res.json({
        mensaje: "Lista de equipos de controlador",
        equipos: equipos
    })
}