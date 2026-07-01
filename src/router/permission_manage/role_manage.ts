import express from "express";
import roleManageHandler from "../../routerHandler/permission_manage/role_manage";
const roleManageRouter = express.Router();

// 查询
roleManageRouter.post("/select", roleManageHandler.selectRole);
// 新增
roleManageRouter.post("/insert", roleManageHandler.insertRole);
// 更新
roleManageRouter.post("/update", roleManageHandler.updateRole);

export default roleManageRouter;