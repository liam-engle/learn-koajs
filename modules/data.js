// database handler module
//
const sqlite3 = require('sqlite3').verbose();
let db;
const setDB = () => {
db = new sqlite3.Database('./db/blog.sqlite'), (err) => {
        if (err) {
            console.error('Database connection failed', err.message);
            process.exit(1);
        }
        console.log('Connected to the SQLite database.');
    };
};

const getDB = () => {
    if (!db) {
        throw new Error('Database not initialized. Call connectDB() first.');
    }
    return db;
};
// Export the Database getter and setter
module.exports = {getDB, setDB};

