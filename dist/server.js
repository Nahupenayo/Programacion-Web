"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mysql2_1 = __importDefault(require("mysql2"));
const cors_1 = __importDefault(require("cors"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const PORT = 5500;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.static(path_1.default.join(__dirname, '../public')));
const db = mysql2_1.default.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "tienda_cafe",
});
let mysqlConectado = false;
db.connect((err) => {
    if (err) {
        console.error(" Error al conectar:", err.message);
        console.log(" Verificar si:");
        console.log("-MySQL está corriendo en XAMPP");
        console.log("-La base de datos 'tienda_cafe' existe");
        console.log("-Usuario y contraseña son correctos\n");
        mysqlConectado = false;
    }
    else {
        console.log(" Conectado a la base de datos de tienda_cafe");
        mysqlConectado = true;
    }
});
app.post("/api/suscribir", (req, res) => {
    const { nombre, email } = req.body;
    console.log("Datos recibidos:", { nombre, email });
    if (!nombre || !email) {
        return res.status(400).json({
            success: false,
            message: "Se requiere Nombre y Email",
        });
    }
    if (nombre.trim().length < 2) {
        return res.status(400).json({
            success: false,
            message: "El nombre debe tener al menos 2 caracteres",
        });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Email no valido",
        });
    }
    const checkQuery = "SELECT id FROM contactos WHERE email = ?";
    db.query(checkQuery, [email], (err, results) => {
        if (err) {
            console.error(" Error al verificar email:", err);
            return res.status(500).json({
                success: false,
                message: "Error en el servidor",
            });
        }
        if (results.length > 0) {
            console.log(" Email duplicado:", email);
            return res.status(400).json({
                success: false,
                message: "Este email ya esta registrado",
            });
        }
        const insertQuery = "INSERT INTO contactos (nombre, email, fecha_registro) VALUES (?, ?, NOW())";
        db.query(insertQuery, [nombre.trim(), email.trim()], (err, result) => {
            if (err) {
                console.error(" Error al guardar en:", err);
                return res.status(500).json({
                    success: false,
                    message: "Error al guardar los datos",
                });
            }
            console.log("Suscriptor guardado");
            console.log("   ID:", result.insertId);
            console.log("   Nombre:", nombre);
            console.log("   Email:", email);
            res.json({
                success: true,
                message: "Gracias por suscribirte",
                id: result.insertId,
            });
        });
    });
});
app.get("/api/contactos", (req, res) => {
    const query = "SELECT * FROM contactos ORDER BY fecha_registro DESC";
    db.query(query, (err, results) => {
        if (err) {
            console.error(" Error al obtener contactos:", err);
            return res.status(500).json({
                success: false,
                message: "Error al obtener datos",
            });
        }
        console.log(" Total de contactos:", results.length);
        res.json({
            success: true,
            data: results,
            total: results.length,
        });
    });
});
app.get("/api/lista-dinamica", (req, res) => {
    const elementos = [
        {
            id: 1,
            titulo: "Café Brasil",
            descripcion: "Un café de cuerpo suave, y baja acidez hacen de BRASIL el ideal para tus preparaciones de café filtrado.",
            precio: 2500,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_BRASIL_frente.jpg"
        },
        {
            id: 2,
            titulo: "Café Barista",
            descripcion: "Nuestro tradicional house blend, el hijo prodigio de la casa. Café pleno, de cuerpo medio, sin acidez ni amargor.",
            precio: 2800,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_BARISTA_frente.jpg"
        },
        {
            id: 3,
            titulo: "Café Minka",
            descripcion: "Este blend nos regala un café de gran cuerpo, con un sabor especiado. Para los amantes del café intenso.",
            precio: 3000,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_MINKA_frente.jpg"
        },
        {
            id: 4,
            titulo: "Café Colombia",
            descripcion: "Café de cuerpo suave, gusto frutado, aroma floral y una delicada acidez. Inconfundible.",
            precio: 3200,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_COLOMBIA_frente.jpg"
        },
        {
            id: 5,
            titulo: "Café Scegliere",
            descripcion: "Combinación única de tres varietales. Un café de cuerpo medio, levemente acidulado y estructuralmente complejo.",
            precio: 2900,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_SCEGLIERE_frente.jpg"
        },
        {
            id: 6,
            titulo: "Café Descafeinado",
            descripcion: "Café originario de Colombia, suave, de cuerpo medio. Recomendado para personas sensibles a la cafeina.",
            precio: 2700,
            imagen: "https://tiendadecafe.com.ar/wp-content/uploads/2021/03/Productos_cafe_packs_descaf_frente.jpg"
        },
    ];
    console.log("Enviando lista:", elementos.length, "elementos");
    res.json(elementos);
});
app.post("/api/login", (req, res) => {
    const { usuario, password } = req.body;
    console.log("Intento de login:", { usuario });
    if (!usuario || !password) {
        return res.status(400).json({
            success: false,
            message: "Se requiere Usuario y Contraseña",
        });
    }
    const query = "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";
    db.query(query, [usuario, password], (err, results) => {
        if (err) {
            console.error(" Error al verificar usuario:", err);
            return res.status(500).json({
                success: false,
                message: "Error en el servidor",
            });
        }
        if (results.length === 0) {
            console.log(" Login fallido para:", usuario);
            return res.status(401).json({
                success: false,
                message: "Usuario o contraseña incorrectos",
            });
        }
        const user = results[0];
        console.log("Login exitoso!!");
        console.log("   Usuario:", user.usuario);
        console.log("   Rol:", user.rol);
        res.json({
            success: true,
            message: "Login exitoso!!",
            usuario: user.usuario,
            rol: user.rol,
            id: user.id,
        });
    });
});
app.get("/api/test", (req, res) => {
    res.json({
        status: " Servidor funcionando",
        database: mysqlConectado ? " BD conectado" : " BD no conectado",
        endpoints: {
            "POST /api/suscribir": "Guardar suscriptor",
            "GET /api/contactos": "Ver todos los contactos",
            "GET /api/lista-dinamica": "Obtener lista de cafés",
            "POST /api/login": "Login de usuarios",
        },
    });
});
let tiempo = 0;
let intervalo;
function iniciarContador() {
    console.log("\n Temporizador Iniciado");
    intervalo = setInterval(() => {
        if (tiempo < 10) {
            console.log(" Conteo:", tiempo);
            tiempo++;
        }
        else {
            clearInterval(intervalo);
            console.log("Conteo completado");
            tiempo = 0;
        }
    }, 2000);
}
iniciarContador();
app.put("/api/contactos/:id", (req, res) => {
    const { id } = req.params;
    const { nombre, email } = req.body;
    if (!nombre || !email) {
        return res.status(400).json({ success: false, message: "Se requiere Nombre y Email" });
    }
    const query = "UPDATE contactos SET nombre = ?, email = ? WHERE id = ?";
    db.query(query, [nombre.trim(), email.trim(), id], (err, result) => {
        if (err) {
            console.error("Error al editar contacto:", err);
            return res.status(500).json({ success: false, message: "Error al actualizar" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Contacto no encontrado" });
        }
        res.json({ success: true, message: "Contacto actualizado correctamente" });
    });
});
app.delete("/api/contactos/:id", (req, res) => {
    const { id } = req.params;
    const query = "DELETE FROM contactos WHERE id = ?";
    db.query(query, [id], (err, result) => {
        if (err) {
            console.error("Error al eliminar contacto:", err);
            return res.status(500).json({ success: false, message: "Error al eliminar" });
        }
        if (result.affectedRows === 0) {
            return res.status(404).json({ success: false, message: "Contacto no encontrado" });
        }
        res.json({ success: true, message: "Contacto eliminado correctamente" });
    });
});
app.listen(PORT, () => {
    console.log(" Servidor Iniciado  :)  ");
    console.log(` Ingresa: http://localhost:${PORT}  `);
});
process.on("SIGINT", () => {
    console.log("\n\n Cerrando servidor   :(");
    db.end();
    clearInterval(intervalo);
    process.exit(0);
});
