import compression from "compression";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import fileUpload from "express-fileupload";
// import mongoSanitize from "express-mongo-sanitize";
import helmet from "helmet";
import createHttpError from "http-errors";
import morgan from "morgan";
import routes from "./routes/index.js";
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
//parse json request body
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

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

// app.use(mongoSanitize());
// api v1 routes
app.use("/api/v1", routes);
//sanitize request data
app.post("/test", (req, res) => {
  // res.send(req.body);
  // res.send("hello from server");
  // res.status(409).json({ message: "there is a conflict" });
  throw createHttpError.BadRequest("this route has an error");
});

app.use(async (req, res, next) => {
  next(createHttpError.NotFound("this route does not exist"));
});

//error handling
app.use(async (err, req, res, next) => {
  res.status(err.status || 500);
  res.send({
    error: {
      status: err.status || 500,
      message: err.message,
    },
  });
});

export default app;
