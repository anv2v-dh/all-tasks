// scripts/syncDb.js
// run with npm run db:sync
// force: true drops the table and remakes it, fine for now since we don't
// have real data we care about yet. probably should change this later
// once i actually have tasks i don't want to lose
import { sequelize } from "../src/config/database.js";
import "../src/models/Todo.js";

async function sync() {
  try {
    await sequelize.sync({ force: true });
    console.log("db synced, tables are ready to go");
    process.exit(0);
  } catch (err) {
    console.error("sync failed:", err);
    process.exit(1);
  }
}

sync();
