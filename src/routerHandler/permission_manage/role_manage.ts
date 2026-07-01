import { Request, Response } from "express";
import { generateErrorLog } from "../../utils";
import { select, insert, update } from "../../db/permission_manage/role_manage";

// 查询角色
const selectRole = async (req: Request<any, any, RoleType_SelectRequest>, res: Response) => {
  let reqAction = "查询角色";
  try {
    let selectRes = await select(req.body)
    res.send({
      success: true,
      msg: "查询角色成功",
      data: selectRes,
    });
  } catch (error) {
    generateErrorLog(reqAction, error);
    res.send({
      success: false,
      msg: "服务器出错",
      data: null,
    });
  }
}

// 新增角色
const insertRole = async (req: Request<any, any, RoleType_InsertRequest>, res: Response) => {
  let reqAction = "新增角色";
  try {
    await insert(req.body)
    res.send({
      success: true,
      msg: "新增角色成功",
      data: null,
    });
  } catch (error) {
    generateErrorLog(reqAction, error);
    res.send({
      success: false,
      msg: "服务器出错",
      data: null,
    });
  }
}

// 更新角色
const updateRole = async (req: Request<any, any, RoleType_UpdateRequest>, res: Response) => {
  let reqAction = "更新角色";
  try {
    await update(req.body)
    res.send({
      success: true,
      msg: "更新角色成功",
      data: null,
    });
  } catch (error) {
    generateErrorLog(reqAction, error);
    res.send({
      success: false,
      msg: "服务器出错",
      data: null,
    });
  }
}

export default {
  selectRole,
  insertRole,
  updateRole,
}