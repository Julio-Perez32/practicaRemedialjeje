import express from 'express';
import enviosRoutes from "./routes/envios.js";
import registrarClientes from "./routes/clientes.js";
import paquetesRoutes from "./routes/paquetes.js";
import rutasRoutes from "./routes/rutas.js";
import vehiculosRoutes from "./routes/vehiculos.js";
import registrarConductores from "./routes/conductores.js"
import loginClienteRoutes from "./routes/loginCliente.js";
import loginConductorRoutes from "./routes/loginConductor.js";
import clientesRoutes from "./routes/clientes.js";
import conductoresRoutes from "./routes/conductores.js"

import cookieParser from 'cookie-parser';

const app = express();

app.use(cookieParser());
app.use(express.json());


app.use("/api/envios", enviosRoutes);
app.use("/api/registrarClientes", registrarClientes);
app.use("/api/paquetes", paquetesRoutes);
app.use("/api/rutas", rutasRoutes);
app.use("/api/vehiculos", vehiculosRoutes);
app.use("/api/conductores", registrarConductores);
app.use("/api/clientes", clientesRoutes);
app.use("/api/conductores", conductoresRoutes);
app.use("/api/loginClientes", loginClienteRoutes);
app.use("/api/loginConductores", loginConductorRoutes);

export default app;