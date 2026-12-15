import db from "../config/database";

// Mengambil semua kategori
export async function getAllCategories() {
    const result = await db.query(`
        SELECT id, name
        FROM categories
        ORDER BY name ASC
    `);

    return result.rows;
}

// Menambahkan kategori
export async function createCategory(name: string) {
    const result = await db.query(`
        INSERT INTO categories (name)
        VALUES ($1)
        RETURNING id, name
    `, [name]);

    return result.rows[0];
}

// Mengubah kategori
export async function updateCategory(id: string, name: string) {
    const result = await db.query(`
        UPDATE categories
        SET name = $1
        WHERE id = $2
        RETURNING id, name
    `, [name, id]);

    return result.rows[0];
}

// Menghapus kategori
export async function deleteCategory(id: string) {
    // Periksa apakah kategori masih digunakan oleh barang
    const used = await db.query(`
        SELECT id
        FROM commodities
        WHERE category_id = $1
        LIMIT 1
    `, [id]);

    if (used.rows.length > 0) {
        return { used: true };
    }

    const result = await db.query(`
        DELETE FROM categories
        WHERE id = $1
        RETURNING id, name
    `, [id]);

    return result.rows[0] || null;
}

export default {
    getAllCategories,
    createCategory,
    updateCategory,
    deleteCategory
};
