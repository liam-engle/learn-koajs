//post-create route
const Router = require('@koa/router');
const router = new Router();

router.get(
"/post/create", async(ctx)=>{
await ctx.render('test'); //  Render Pug Post Creation Form
}
);

module.exports = router;
