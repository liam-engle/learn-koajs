//about-router.js about page route module
const Router = require('@koa/router');
const router = new Router();

router.get('/about', async (ctx) => {
        await ctx.render('about',{title:'Koa App'});
});
module.exports = router;


