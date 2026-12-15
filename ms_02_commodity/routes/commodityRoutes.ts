import express from "express";
import controller from "../controllers/commodityController";
import priceHistoryController from "../controllers/priceHistoryController";
import {
    validateUUIDParam,
    validateCommodityQuery,
    validateCommodityBody
} from "../middleware/validation";

const router = express.Router();

// Menampilkan semua barang
router.get(
    "/",
    validateCommodityQuery,
    controller.getAll
);

// Menambahkan barang (OWNER)
router.post(
    "/",
    validateCommodityBody,
    controller.create
);

// Riwayat perubahan harga (OWNER)
router.get(
    "/:id/price-histories",
    validateUUIDParam,
    priceHistoryController.getByCommodityId
);

// Detail barang
router.get(
    "/:id",
    validateUUIDParam,
    controller.getById
);

// Mengubah barang (OWNER)
router.put(
    "/:id",
    validateUUIDParam,
    validateCommodityBody,
    controller.update
);

// Menonaktifkan barang (soft delete, OWNER)
router.delete(
    "/:id",
    validateUUIDParam,
    controller.deactivate
);

export default router;
