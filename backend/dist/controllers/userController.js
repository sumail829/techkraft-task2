"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getSingleUser = exports.getUser = exports.loginUser = exports.createUser = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const mongoose_1 = __importDefault(require("mongoose"));
const bcrypt_1 = __importDefault(require("bcrypt"));
require("dotenv/config");
const userModel_1 = __importDefault(require("../models/userModel"));
const createUser = async (req, res) => {
    try {
        const { email, password, name } = req.body;
        const userExist = await userModel_1.default.findOne({ email });
        if (userExist) {
            res.status(409).json({ message: "User already exist" });
            return;
        }
        const salt = await bcrypt_1.default.genSalt(10);
        const hashedPassword = await bcrypt_1.default.hash(password, salt);
        const newUser = await new userModel_1.default({
            email,
            name,
            password: hashedPassword,
            role: "buyer",
        }).save();
        res.status(201).json({
            message: "User created",
            user: newUser,
        });
    }
    catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.createUser = createUser;
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel_1.default.findOne({ email });
        if (!user) {
            res.status(404).json({ message: "User doesn't exist" });
            return;
        }
        const isMatch = await bcrypt_1.default.compare(password, user.password);
        if (!isMatch) {
            res.status(401).json({ message: "Invalid credentials" });
            return;
        }
        const token = jsonwebtoken_1.default.sign({
            id: user._id,
            email: user.email,
            role: user.role,
        }, process.env.JWT_USERTOKEN, { expiresIn: "7d" });
        const { password: _, ...userData } = user.toObject();
        res.status(200).json({
            message: "Login successful",
            token,
            user: userData,
        });
    }
    catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.loginUser = loginUser;
// 👉 GET ALL USERS
const getUser = async (req, res) => {
    try {
        const users = await userModel_1.default.find();
        if (users.length === 0) {
            res.status(404).json({ message: "No user registered yet" });
            return;
        }
        res.status(200).json({
            message: "Fetched all users",
            fetcheduser: users,
        });
    }
    catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.getUser = getUser;
// 👉 GET SINGLE USER
const getSingleUser = async (req, res) => {
    try {
        const singleUser = await userModel_1.default.findById(req.params.id);
        if (!singleUser) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        res.status(200).json({
            message: "Fetched single user",
            fetcheduser: singleUser,
        });
    }
    catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.getSingleUser = getSingleUser;
// 👉 UPDATE USER
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
            res.status(400).json({ message: "Invalid user id" });
            return;
        }
        if (req.body.password) {
            const salt = await bcrypt_1.default.genSalt(10);
            req.body.password = await bcrypt_1.default.hash(req.body.password, salt);
        }
        const updatedUser = await userModel_1.default.findByIdAndUpdate(id, req.body, {
            new: true,
        });
        if (!updatedUser) {
            res.status(404).json({ message: "No user found" });
            return;
        }
        res.status(200).json({
            message: "User updated successfully",
            updatedUser,
        });
    }
    catch (error) {
        console.log("something went wrong", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.updateUser = updateUser;
// 👉 DELETE USER
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        if (!mongoose_1.default.Types.ObjectId.isValid(id)) {
            res.status(400).json({ message: "Invalid user ID" });
            return;
        }
        const deletedUser = await userModel_1.default.findByIdAndDelete(id);
        if (!deletedUser) {
            res.status(404).json({ message: "User not found" });
            return;
        }
        res.status(200).json({
            message: "User deleted successfully",
        });
    }
    catch (error) {
        console.log("Something went wrong:", error);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.deleteUser = deleteUser;
