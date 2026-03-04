const Pool = require("pg").Pool;

const pool = new Pool({
    user: "postgres",
    password: "@MozambiqueFirst258",
    host: "database",
    port: 5432,
    database: "todoapp"
});

module.exports = pool;