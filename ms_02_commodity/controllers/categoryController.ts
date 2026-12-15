import type { Request, Response } from "express";
import categoryService from "../services/categoryService";
import messages from "../utils/messages";
import validators from "../utils/validators";

// Menampilkan semua kategori
export async function getAll(req: Request, res: Response) {
    try {
        const categories = await categoryService.getAllCategories();

        return res.status(200).json({
            message: "Data kategori berhasil diambil.",
            data: categories
        });

    } catch (error) {
        console.error("Gagal mengambil data kategori:", error);

        return res.status(500).json({
            message: messages.SERVER_ERROR
        });
    }
}

// Menambahkan kategori
export async function create(req: Request, res: Response) {
    try {
        const { name } = req.body;

        const validationError =
            validators.validateCategoryName(name);

        if (validationError) {
            return res.status(400).json({
                message: validationError
            });
        }

        const data = await categoryService.createCategory(
            name.trim()
        );

        return res.status(201).json({
            message: messages.CATEGORY.CREATED,
            data
        });

    } catch (error: any) {
        console.error("Gagal menambahkan kategori:", error);

        if (error.code === "23505" || error.code === "P2002") {
            return res.status(409).json({
                message: messages.CATEGORY.NAME_EXISTS
            });
        }

        return res.status(500).json({
            message: messages.SERVER_ERROR
        });
    }
}

// Mengubah kategori
export async function update(req: Request, res: Response) {
    try {
        const id = String(req.params.id || "");
        const { name } = req.body;

        // Validasi ID
        const idError = validators.validateId(id);

        if (idError) {
            return res.status(400).json({
                message: idError
            });
        }

        // Validasi nama
        const validationError =
            validators.validateCategoryName(name);

        if (validationError) {
            return res.status(400).json({
                message: validationError
            });
        }

        const data = await categoryService.updateCategory(
            id,
            name.trim()
        );

        if (!data) {
            return res.status(404).json({
                message: messages.CATEGORY.NOT_FOUND
            });
        }

        return res.status(200).json({
            message: messages.CATEGORY.UPDATED,
            data
        });

    } catch (error: any) {
        console.error("Gagal mengubah kategori:", error);

        if (error.code === "23505" || error.code === "P2002") {
            return res.status(409).json({
                message: messages.CATEGORY.NAME_EXISTS
            });
        }

        return res.status(500).json({
            message: messages.SERVER_ERROR
        });
    }
}

// Menghapus kategori
export async function remove(req: Request, res: Response) {
    try {
        const id = String(req.params.id || "");
        // Validasi ID
        const idError = validators.validateId(id);

        if (idError) {
            return res.status(400).json({
                message: idError
            });
        }

        const data = await categoryService.deleteCategory(id);

        if (!data) {
            return res.status(404).json({
                message: messages.CATEGORY.NOT_FOUND
            });
        }

        if ("used" in data && data.used) {
            return res.status(409).json({
                message: messages.CATEGORY.IN_USE
            });
        }

        return res.status(200).json({
            message: messages.CATEGORY.DELETED,
            data
        });

    } catch (error) {
        console.error("Gagal menghapus kategori:", error);

        return res.status(500).json({
            message: messages.SERVER_ERROR
        });
    }
}

export default {
    getAll,
    create,
    update,
    remove
};
