const Koa = require('koa');
const Router = require('@koa/router');
const Pug = require('koa-pug');
const helmet = require('koa-helmet');
const sqlite3 = require('sqlite3').verbose();
const loginRouter = require('./routes/login-router');

const app = new Koa();
const router = new Router();
// use helmet for security
app.use(helmet());


// Connect to the SQLite database
const db = new sqlite3.Database('./db/blog.sqlite', (err) => {
	if (err) {
		console.error('Error connecting to the database:', err.message);
	} else {
		console.log('Connected to the SQLite database.');
	}
});

// use and configure pug
const pug = new Pug({
	viewPath: './views',
	app: app
});

// Set up an index route
router.get('/', async (ctx) => {
	await ctx.render('index', { title:'Koa App', message: 'Hello World' });
});

// Set up an about page
router.get('/about', async (ctx) => {
	await ctx.render('about', { title:'Koa App' });
});

// Set up a feed page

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

// Set Route for indivitual posts
router.get('/posts/:id', async (ctx) => {
//	console.log("This is id value outside of async getPosts: "+ctx.params.id);
    const getPosts = () => {
        return new Promise((resolve, reject) => {
//		console.log("This is id value before query: "+id);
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
// Set Route for posts by author

// Set Route for posts by month

// Set Route for signing in


// Use the routers
app.use(router.routes()).use(router.allowedMethods());
app.use(loginRouter.routes()).use(loginRouter.allowedMethods());

// Start the server
app.listen(3000, () => {
	console.log('Server is running on http://localhost:3000');
});

