import express from "express";
import helloRouter from "./routes/hello.route.js";
import userRouter from "./routes/users.route.js";
const app = express();
const port = 3000;
// membaca json
app.use(express.json());
// memanggil router
app.use(helloRouter);
app.use(userRouter);
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
//# sourceMappingURL=index.js.map