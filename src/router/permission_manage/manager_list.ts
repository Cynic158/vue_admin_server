import express from "express";
import managerListHandler from "../../routerHandler/permission_manage/manager_list";
const managerListRouter = express.Router();

// 查询
managerListRouter.post("/select", managerListHandler.selectManager);
// 新增
managerListRouter.post("/insert", managerListHandler.insertManager);
// 更新
managerListRouter.post("/update", managerListHandler.updateManager);

export default managerListRouter;