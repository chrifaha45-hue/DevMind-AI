import { pool } from "./src/config/database";

async function inspectUsersTable() {
    try {
        const result = await pool.query(`
            SELECT
                column_name,
                data_type,
                is_nullable,
                column_default
            FROM information_schema.columns
            WHERE table_schema = 'public'
            AND table_name = 'users'
            ORDER BY ordinal_position;
        `);

        console.table(result.rows);
    } catch (error) {
        console.error("Schema inspection failed:", error);
    } finally {
        await pool.end();
    }
}

inspectUsersTable();
