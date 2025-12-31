//feed-router.js feed page router module
const Router = require('@koa/router');
const router = new Router();
const sqlite3 = require('sqlite3').verbose();

// Connect to the SQLite database
const db = new sqlite3.Database('./db/blog.sqlite', (err) => {
        if (err) {
                console.error('Error connecting to the database:', err.message);
        } else {
                console.log('Connected to the SQLite database.');
        }
});

//feed route
router.get('/posts', async (ctx) => {
    const getPosts = () => {
        return new Promise((resolve, reject) => {
            db.all("SELECT * FROM Posts", [], (error, rows) => {
                if (error) {
                    reject(error); // Reject the promise on error
                } else {
                    resolve(rows); // Resolve with the retrieved rows
                }
            });
        });
    };

    try {
        const rows = await getPosts(); // Await the result of the query
       // console.log("Rows Retrieved:", rows); // Logging out the rows for debugging
        await ctx.render('posts', { title: 'Koa App', posts: rows }); // Pass rows to Pug
    } catch (error) {
        console.error("Error fetching posts:", error);
        ctx.status = 500; // Set an appropriate HTTP status code
        ctx.body = 'Internal Server Error'; // Send error response
    }
});

module.exports = router;

