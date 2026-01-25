require('@dotenvx/dotenvx').config({path:'./.env'});
const Koa = require('koa');
const Router = require('@koa/router');
const Pug = require('koa-pug');
const helmet = require('koa-helmet');
const sqlite3 = require('sqlite3').verbose();
const serve = require('koa-static');
//import routes
const indexRouter = require('./routes/index-router');
const aboutRouter = require('./routes/about-router');
const feedRouter = require('./routes/feed-router');
const postRouter = require('./routes/post-router');
const loginRouter = require('./routes/login-router');
const postCreateRouter = require('./routes/post-create');
const postSubmitRouter = require('./routes/post-submit');
//import data handlers
const {getDB, setDB} = require('./modules/data.js');
// Declare Globals
//console.log(process.env.PORT);
let PORT = process.env.PORT || 3000;
// Initialize app 
const app = new Koa();
const router = new Router();

// use helmet for security
app.use(helmet());

// use and configure pug
const pug = new Pug({
	viewPath: './views',
	app: app
});
// add database connection to context for use in routes
setDB();
app.use(async (ctx, next) => {
    ctx.db = getDB();
    await next();
});
// Static CSS Route
app.use(serve('views/css'));
// Use the routers
app.use(indexRouter.routes()).use(indexRouter.allowedMethods());
app.use(aboutRouter.routes()).use(aboutRouter.allowedMethods());
app.use(feedRouter.routes()).use(feedRouter.allowedMethods());
app.use(postRouter.routes()).use(postRouter.allowedMethods());
app.use(loginRouter.routes()).use(loginRouter.allowedMethods());
app.use(postSubmitRouter.routes()).use(postSubmitRouter.allowedMethods());
app.use(postCreateRouter.routes()).use(postCreateRouter.allowedMethods());
// Start the server
app.listen(PORT, () => {
	console.log('Server is running on '+process.env.DOMAIN+':'+PORT);
});

