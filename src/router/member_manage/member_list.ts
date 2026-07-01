import express from "express";
import memberListHandler from "../../routerHandler/member_manage/member_list";
const memberListRouter = express.Router();

// 查询
memberListRouter.post("/select", memberListHandler.selectMember);
// 新增
memberListRouter.post("/insert", memberListHandler.insertMember);
// 更新
memberListRouter.post("/update", memberListHandler.updateMember);

export default memberListRouter;