import dotenv from "dotenv";
import app from "./app.js";

//dotEnv config
dotenv.config();

//env variables
const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`SERVER IS LISTENING on ${PORT}...`);
});
