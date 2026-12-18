"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const favouriteController_1 = require("../controllers/favouriteController");
const verifyUserToken_1 = __importDefault(require("../middleware/verifyUserToken"));
const router = express_1.default.Router();
router.post("/add", verifyUserToken_1.default, favouriteController_1.addFavourite);
router.delete("/:propertyId", verifyUserToken_1.default, favouriteController_1.removeFavourite);
router.get("/my", verifyUserToken_1.default, favouriteController_1.getMyFavourites);
exports.default = router;
