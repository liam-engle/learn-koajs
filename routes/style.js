// route to css
const Router = require('@koa/router');
const router = new Router();

router.get('/styles/styles.css', async (ctx) => {
        await ctx.render('index',{title:'Koa App',message:'Welcome!'});
});
module.exports = router;

