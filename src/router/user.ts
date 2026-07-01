import express from "express";
import userHandler from "../routerHandler/user";
const userRouter = express.Router();

// 登录
userRouter.post("/login", userHandler.userLogin);
// 注册
userRouter.post("/reg", userHandler.userReg);
// 获取验证码
userRouter.post("/emailcode", userHandler.getEmailCode);
// 修改密码
userRouter.post("/pwd", userHandler.userPwd);
// 绑定邮箱
userRouter.post("/bind", userHandler.userEmail);
// 获取用户信息
userRouter.get("/info", userHandler.userInfo);

export default userRouter;