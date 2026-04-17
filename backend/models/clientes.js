import { Schema, model } from "mongoose";

const esquemaCLientes = new Schema(
  {
    name: { type: String },
    lastName: { type: String },
    email: { type: String },
    password: { type: String },
    phone: { type: String },
    isVerified: { type: Boolean },
    failedLoginAttempts: { type: Number },
    loginAttempts: { type: Number },
    timeOut: { type: Date },
  },
  {
    timestamps: true,
    strict: false,
  },
);

export default model("clientes", esquemaCLientes);
