//post-create route
const Router = require('@koa/router');
const router = new Router();

router.get(
"/create", async(ctx)=>{
await ctx.render('post-create',title="Write Your Post"); //  Render Pug Post Creation Form
}
);

module.exports = router;
