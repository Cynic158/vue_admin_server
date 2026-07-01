import express from "express";
import menuConfigHandler from "../../routerHandler/permission_manage/menu_config";
const menuConfigRouter = express.Router();

// 查询
menuConfigRouter.post("/select", menuConfigHandler.selectMenu);
// 查询全部
menuConfigRouter.get("/selectall", menuConfigHandler.selectAllMenu);
// 新增
menuConfigRouter.post("/insert", menuConfigHandler.insertMenu);
// 更新
menuConfigRouter.post("/update", menuConfigHandler.updateMenu);

export default menuConfigRouter;