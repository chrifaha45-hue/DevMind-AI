import { pool } from "./src/config/database";

async function insertHaythem() {
    try {
        const result = await pool.query(
            `INSERT INTO users (username, email, password_hash)
             VALUES ($1, $2, $3)
             RETURNING id, username, email, created_at`,
            [
                "haythem",
                "haythem.test@example.com",
                "TEST_ONLY_NOT_A_REAL_HASH"
            ]
        );

        console.log("User created:");
        console.table(result.rows);

    } catch (error) {
        console.error("Insert failed:", error);
    } finally {
        await pool.end();
    }
}

insertHaythem();
