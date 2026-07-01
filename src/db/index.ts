import knex from "knex";

const db = knex({
  client: "sqlite3",
  connection: {
    // 数据库文件路径（不存在会自动创建，建议放在项目根目录）
    // 若想内存运行（重启数据丢失，适合模板演示），改为 filename: ":memory:"
    filename: "./vueadmin.sqlite3",
  },
  useNullAsDefault: true, // SQLite 必须配置这个（解决默认值问题）
  pool: {
    min: 1,
    max: 1, // SQLite 单文件数据库，无需多连接，设为1即可
  },
});

export default db;