"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyFavourites = exports.removeFavourite = exports.addFavourite = void 0;
const favouriteModel_1 = __importDefault(require("../models/favouriteModel"));
const addFavourite = async (req, res) => {
    try {
        const userId = req.user.id;
        const { propertyId } = req.body;
        const alreadyExists = await favouriteModel_1.default.findOne({
            user: userId,
            propertyId,
        });
        if (alreadyExists) {
            res.status(400).json({ message: "Already in favourites" });
            return;
        }
        const favourite = await favouriteModel_1.default.create({
            user: req.user.id,
            propertyId,
        });
        res.status(201).json({
            message: "Added to favourites",
            favourite,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.addFavourite = addFavourite;
// 👉 REMOVE FAVOURITE
const removeFavourite = async (req, res) => {
    try {
        const userId = req.user.id;
        const { propertyId } = req.params;
        const deleted = await favouriteModel_1.default.findOneAndDelete({
            user: userId,
            propertyId,
        });
        if (!deleted) {
            res.status(404).json({ message: "Not found in favourites" });
            return;
        }
        res.status(200).json({
            message: "Removed from favourites",
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.removeFavourite = removeFavourite;
const getMyFavourites = async (req, res) => {
    try {
        const userId = req.user.id;
        const favourites = await favouriteModel_1.default.find({ user: userId });
        res.status(200).json({
            message: "Fetched favourites",
            favourites,
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.getMyFavourites = getMyFavourites;
