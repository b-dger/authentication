import jwt from "jsonwebtoken";
import "dotenv/config";

const token = jwt.sign(
  {
    id: 123,
    roles: ["admin"] 
  },
  process.env.JWT_SECRET,
  { algorithm: "HS256", expiresIn: "20m" }
);

console.log("TOKEN:\n", token);

const tokenUser = jwt.sign(
  { id: 2, roles: ["user"] 

  }, process.env.JWT_SECRET, 
  { algorithm: "HS256", expiresIn: "20m" });
console.log("USER JWT:\n", tokenUser);
