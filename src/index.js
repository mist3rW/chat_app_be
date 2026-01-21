import app from "./app.js";

//env variables
const PORT = process.env.PORT || 8000;

console.log("NODE_ENV:", process.env.NODE_ENV);

app.listen(PORT, () => {
  console.log(`SERVER IS LISTENING on ${PORT}...`);
});
