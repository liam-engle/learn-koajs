//post-router.js individule post selection module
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

router.get('/posts/:id', async (ctx) => {
//      console.log("This is id value outside of async getPosts: "+ctx.params.id);
    const getPosts = () => {
        return new Promise((resolve, reject) => {
//              console.log("This is id value before query: "+id);
            db.all("SELECT * FROM Posts WHERE id='"+ctx.params.id+"'", [], (error, rows) => {
                if (error) {
                    reject(error); // Reject the promise on error
                } else {
                    resolve(rows); // Resolve with the retrieved rows
                    console.log(rows);
                }
            });
        });
    };

    try {
        const rows = await getPosts(); // Await the result of the query
        console.log("Rows Retrieved:", rows); // Logging out the rows for debugging
        await ctx.render('post', { title: 'Koa App', post: rows }); // Pass rows to Pug
    } catch (error) {
        console.error("Error fetching post:", error);
        ctx.status = 500; // Set an appropriate HTTP status code
        ctx.body = 'Internal Server Error'; // Send error response
    }
});
module.exports = router;
