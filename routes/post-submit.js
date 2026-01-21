//post-submit route
const Router = require('@koa/router');
const router = new Router();

router.get(
"/post/submit", async(ctx)=>{
await ctx.render('test'); //  Render Pug Post Creation Form
}
);

module.exports = router;
