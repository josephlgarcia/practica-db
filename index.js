const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
require("dotenv").config();

const app = express();
const port = 3000;

const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASS
});


app.use(cors());

app.set("view engine", "ejs");

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.get("/", (req, res) => {
    res.render("registro", {}, (err, html) => {
        if (err) {
            console.error("Error al renderizar la vista:", err);
            res.status(500).send("Error al cargar la vista");
        } else {
            res.send(html);
        }
    });
});

app.get('/estudiantes', (req, res) => {
    conexion.query('SELECT * FROM estudiantes;', (error, results) => {
        if (error) {
            res.status(500).send('error en la base de datos');
            return;
        }
        res.json(results);
    });
});

app.post("/validar", (req, res) => {
    const datos = req.body;
    
    const primerNombre = datos.primerNombre;
    const segundoNombre = datos.segundoNombre;
    const primerApellido = datos.primerApellido;
    const segundoApellido = datos.segundoApellido;
    const idCarrera = parseInt(datos.idCarrera);

    const registrar = `
    INSERT INTO estudiantes
    (primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, id_carrera)
    VALUES
    (?, ?, ?, ?, ?)
    ;`;

    conexion.query(registrar, [primerNombre, segundoNombre, primerApellido, segundoApellido, idCarrera] ,(error) => {
        if (error){
            console.error(error);
        } else{
            console.log("datos almacenados correctamente");
            res.redirect("/");   
        }
    });

});


app.listen(port, () => {
    console.log(`Servidor escuchado en ${port}`);
    console.log(`vista: http://localhost:${port}`); 
});