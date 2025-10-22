import express from "express";
import multer from "multer";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

// store uploaded files in "uploads" folder
const upload = multer({ dest: "uploads/" });

// serve static images from uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --- upload route ---
app.post("/upload", upload.single("image"), (req, res) => {
  res.json({
    success: true,
    imageUrl: `https://your-app-name.onrender.com/uploads/${req.file.filename}`,
  });
});

// --- example products route ---
const products = [
  { id: 1, name: "Custom Mug", image: "/uploads/sample1.jpg", price: 199 },
  { id: 2, name: "T-Shirt Print", image: "/uploads/sample2.jpg", price: 39 },
];

app.get("/products", (req, res) => {
  res.json(products);
});

app.listen(10000, () => console.log("✅ Server running on port 10000"));

