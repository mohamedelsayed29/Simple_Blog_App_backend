import userRouter from './Modules/User/user.controller.js';
import authRouter from './Modules/Auth/auth.controller.js';
import blogRouter from './Modules/Blog/blog.controller.js';

const bootstrap = (app , express)=>{
    app.use(express.json());
    app.use("/users", userRouter);
    app.use("/auth", authRouter);
    app.use('/blog', blogRouter);
    app.all('/*dummy',(req,res)=>{
        return res.status(404).json({message:"Not Found Handler"})
    })
}
export default bootstrap;