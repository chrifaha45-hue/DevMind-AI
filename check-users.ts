import { pool } from "./src/config/database";

async function checkUsers() {
    try {
        const result = await pool.query(
            "SELECT id, username, email, created_at FROM users ORDER BY id"
        );

        console.table(result.rows);
        console.log("Total users:", result.rowCount);
    } catch (error) {
        console.error("Database query failed:", error);
    } finally {
        await pool.end();
    }
}

checkUsers();
