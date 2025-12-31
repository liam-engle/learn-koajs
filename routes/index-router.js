//index-router.js index route module
const Router = require('@koa/router');
const router = new Router();

router.get('/', async (ctx) => {
        await ctx.render('index',{title:'Koa App',message:'Welcome!'});
});
module.exports = router;

