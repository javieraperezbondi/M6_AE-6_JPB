const express = require('express');
const hbs = require('hbs');
const path = require('path');

const app = express();
const PORT = 3000;

app.set('view engine', 'hbs');

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/contacto', (req, res) => {
    res.render('contacto', {
        nombre: 'Javiera Pérez',
        correo: 'javiera@email.com'
    });
});

app.get('/cursos', (req, res) => {
    res.render('cursos', {
        curso: 'Desarrollo Full Stack JavaScript',
        profesor: 'Cesar Arnáez'
    });
});
app.get('/api/cursos', (req, res) => {
    try {
        res.status(200).json({
            mensaje: 'Listado de cursos obtenido correctamente'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error interno del servidor'
        });
    }
});
app.post('/api/cursos', (req, res) => {
    try {
        res.status(201).json({
            mensaje: 'Curso creado correctamente'
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al crear curso'
        });
    }
});
app.put('/api/cursos/:id', (req, res) => {
    try {

        const id = req.params.id;

        if (id <= 0) {

            console.error('ID inválido');

            res.status(400).json({
                error: 'ID inválido'
            });

        } else {

            res.status(200).json({
                mensaje: `Curso ${id} actualizado correctamente`
            });

        }

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: 'Error al actualizar curso'
        });

    }
});
app.delete('/api/cursos/:id', (req, res) => {
    try {
        const id = req.params.id;

        res.status(200).json({
            mensaje: `Curso ${id} eliminado correctamente`
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            error: 'Error al eliminar curso'
        });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});