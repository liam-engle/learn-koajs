//feed-router.js feed page router module
const Router = require('@koa/router');
const router = new Router();

//feed route
router.get('/posts', async (ctx) => {
    const getPosts = () => {
        return new Promise((resolve, reject) => {
           ctx.db.all("SELECT * FROM Posts", [], (error, rows) => {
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

