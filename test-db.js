// test-db.js
import { ping, query } from "./src/config/db.js";

async function main() {
  try {
    const ok = await ping();
    console.log("Ping ao banco:", ok ? "OK ✅" : "FALHOU ❌");

    const result = await query("SELECT current_database() as db, NOW() as agora");
    console.log("Banco atual:", result.rows[0].db);
    console.log("Horário do banco:", result.rows[0].agora);
  } catch (err) {
    console.error("Erro ao testar o banco:", err);
  } finally {
    process.exit(0);
  }
}

main();
