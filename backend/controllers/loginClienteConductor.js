import jsonwebtoken from "jsonwebtoken";
import bcrypt from "bcryptjs";

import conductorModel from "../models/conductores.js";
import { config } from "../config.js";

const loginConductorController = {};
loginConductorController.login = async (req, res) => {
  try {
  // solicitar los datos (el front debe enviar la contraseña en claro en `password`)
  const { email, password } = req.body;

    //verificar que existe el correo en la bd
    const userfound = await conductorModel.findOne({ email });

    if (!userfound) {
      return res.status(404).json({ message: "Customer not found" });
    }

    //verificar que no este bloqueado
    if (userfound.timeOut && userfound.timeOut > Date.now()) {
      return res.status(403).json({ message: "Cuenta Bloqueada" });
    }

    // obtener el hash almacenado (soportamos campos antiguos/variantes)
    const storedHash = userfound.password || userfound.password || null;
    if (!storedHash) {
      console.log("Stored password hash not found for user: ", userfound._id);
      return res.status(500).json({ message: "Server error: password not set" });
    }

    // validar la contraseña (password es el texto plano enviado por el frontend)
    const isMatch = await bcrypt.compare(password, storedHash);
    if (!isMatch) {
      //si se equivoca en la contraseña vamos a sumarle 1 a los intentos fallidos
      // soportar nombres de campo existentes y mantener consistencia en `failedLoginAttempts`
      const previousAttempts =
        userfound.failedLoginAttempts || userfound.loginAttempts || userfound.loginAttemps || 0;
      userfound.failedLoginAttempts = previousAttempts + 1;

      console.log("este es la cantidad de login "+ userfound.failedLoginAttempts)
      if (userfound.failedLoginAttempts >= 5) {
        userfound.timeOut = Date.now() + 15 * 60 * 1000; // Bloquea la cuenta por 15 minutos
        userfound.failedLoginAttempts = 0; // Reinicia los intentos fallidos después de bloquear la cuenta
        await userfound.save();
        return res.status(403).json({
          message: "Cuenta Bloqueada por demasiados intentos fallidos",
        });
      }

      await userfound.save();
      return res.status(401).json({ message: "Contraseña incorrecta" });
    }

    //si escribe la contraseña bien, hay que borrar los intentos fallidos y el timeOut
  // si escribe la contraseña bien, hay que borrar los intentos fallidos y el timeOut
  userfound.failedLoginAttempts = 0;
  userfound.timeOut = null;
    await userfound.save();


    //generar la cookie
    const token = jsonwebtoken.sign(
        //que vamos a guardar?
        {id: userfound._id, userType: "customer"},
        //con que lo vamos a firmar?
        config.JWT.secret,
        //tiempo de expiracion
        {expiresIn: "30d"}
    )

    //Guardamos el token en una cookie
    res.cookie("authCookie", token)

    //listo
    return res.status(200).json({message: "login Exitoso"})
  } catch (error) {
    console.log("error"+error)
    return res.status(500).json({message: "internal server error"})
  }
};

export default loginConductorController;
