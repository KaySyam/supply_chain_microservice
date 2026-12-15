
const db = require("../config/database");

// Mengambil riwayat harga berdasarkan ID barang
async function getPriceHistories(commodityId) {
    const result = await db.query(
        `SELECT
            id,
            commodity_id,
            cost_price,
            selling_price,
            changed_by,
            changed_by_name,
            effective_at
        FROM price_histories
        WHERE commodity_id = $1
        ORDER BY effective_at DESC`,
        [commodityId]
    );

    return result.rows.map((row) => ({
        id: row.id,
        commodity_id: row.commodity_id,
        cost_price: String(row.cost_price),
        selling_price: String(row.selling_price),
        changed_by: row.changed_by,
        changed_by_name: row.changed_by_name,
        effective_at: row.effective_at instanceof Date
            ? row.effective_at.toISOString()
            : row.effective_at
    }));
}

module.exports = {
    getPriceHistories
};
       