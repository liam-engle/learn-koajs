const Koa = require('koa');
const Router = require('@koa/router');
const Pug = require('koa-pug');
const helmet = require('koa-helmet');
//import routes
const indexRouter = require('./routes/index-router');
const aboutRouter = require('./routes/about-router');
const feedRouter = require('./routes/feed-router');
const postRouter = require('./routes/post-router');
const loginRouter = require('./routes/login-router');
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
// database api

// Use the routers
app.use(indexRouter.routes()).use(indexRouter.allowedMethods());
app.use(aboutRouter.routes()).use(aboutRouter.allowedMethods());
app.use(feedRouter.routes()).use(feedRouter.allowedMethods());
app.use(postRouter.routes()).use(postRouter.allowedMethods());
app.use(loginRouter.routes()).use(loginRouter.allowedMethods());

// Start the server
app.listen(3000, () => {
	console.log('Server is running on http://localhost:3000');
});

