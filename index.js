import express from "express";
import userRoutes from "./routes/userRoute.js";
import postRoutes from "./routes/postRoute.js"; // si tu as aussi les posts

const app = express();
app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/posts", postRoutes); // facultatif si tu as les posts

// Lancer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
