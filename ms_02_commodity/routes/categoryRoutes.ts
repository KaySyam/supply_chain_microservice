import express from "express";
import categoryController from "../controllers/categoryController";
import {
    validateUUIDParam,
    validateCategoryBody
} from "../middleware/validation";

const router = express.Router();

// Menampilkan semua kategori
router.get("/", categoryController.getAll);

// Menambahkan kategori
router.post(
    "/",
    validateCategoryBody,
    categoryController.create
);

// Mengubah kategori
router.put(
    "/:id",
    validateUUIDParam,
    validateCategoryBody,
    categoryController.update
);

// Menghapus kategori
router.delete(
    "/:id",
    validateUUIDParam,
    categoryController.remove
);

export default router;
