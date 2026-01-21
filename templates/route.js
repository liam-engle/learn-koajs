//empty route
const Router = require('@koa/router');
const router = new Router();

router.get(
"/trigger/hook", async(ctx)=>{
await ctx.render('test'); //  Render Pug              
}
);

module.exports = router;
