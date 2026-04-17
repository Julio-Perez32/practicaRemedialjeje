import express from "express";

import loginClientes from "../controllers/loginClienteController.js";

const router = express.Router();

router.route("/").post(loginClientes.login);

export default router;