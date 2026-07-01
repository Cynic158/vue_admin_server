import express from "express";
import appHandler from "../routerHandler/app";
const appRouter = express.Router();

// 上传图片
appRouter.post("/upload/image", appHandler.uploadImage);
// 上传文件
appRouter.post("/upload/file", appHandler.uploadFile);

export default appRouter;