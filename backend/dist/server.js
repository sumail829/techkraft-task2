"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
const userRoutes_1 = __importDefault(require("./routes/userRoutes"));
const favouriteRoutes_1 = __importDefault(require("./routes/favouriteRoutes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, cors_1.default)({
    origin: process.env.FRONTEND_URL,
    credentials: true
}));
app.use(express_1.default.json());
app.use("/api", userRoutes_1.default);
app.use("/api/favourite", favouriteRoutes_1.default);
app.get("/", (req, res) => {
    res.send("Backend is running");
});
const PORT = Number(process.env.PORT) || 5000;
const startServer = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGODB_URL);
        console.log(" MongoDB connected successfully");
        app.listen(PORT, "0.0.0.0", () => {
            console.log(` Server running on port ${PORT}`);
        });
    }
    catch (error) {
        console.error("MongoDB connection failed", error);
        process.exit(1);
    }
};
startServer();
