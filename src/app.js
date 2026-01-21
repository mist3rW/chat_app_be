import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fileUpload from "express-fileupload";
import mongoSanitize from "express-mongo-sanitize";
import helmet from "helmet";
import morgan from "morgan";

//dotEnv config
dotenv.config();
// create express app
const app = express();

//morgan
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

//helmet
app.use(helmet());

//parse json request url
app.use(express.json());
//parse json request body
app.use(express.urlencoded({ extended: true }));
//sanitize request data
app.use(mongoSanitize());

//enable Cookie Parser
app.use(cookieParser());

//gzip compression
app.use(compression());

//file upload
app.use(
  fileUpload({
    useTempFiles: true,
  }),
);

//cors
app.use(cors());

app.post("/test", (req, res) => {
  res.send(req.body);
  res.send("hello from server");
});

export default app;
