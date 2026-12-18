"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controllers/userController");
const verifyUserToken_1 = __importDefault(require("../middleware/verifyUserToken"));
const router = express_1.default.Router();
router.post("/user/create", userController_1.createUser);
router.post("/user/login", userController_1.loginUser);
router.get("/user/", verifyUserToken_1.default, userController_1.getUser);
router.get("/user/:id", verifyUserToken_1.default, userController_1.getSingleUser);
router.patch("/user/:id", verifyUserToken_1.default, userController_1.updateUser);
router.delete("/user/:id", verifyUserToken_1.default, userController_1.deleteUser);
exports.default = router;
