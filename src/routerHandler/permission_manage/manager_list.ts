import { Request, Response } from "express";
import { generateErrorLog } from "../../utils";
import { select, insert, update } from "../../db/permission_manage/manager_list";

// 查询管理
const selectManager = async (req: Request<any, any, ManagerType_SelectRequest>, res: Response) => {
  let reqAction = "查询管理";
  try {
    let selectRes = await select(req.body)
    res.send({
      success: true,
      msg: "查询管理成功",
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

// 新增管理
const insertManager = async (req: Request<any, any, ManagerType_InsertRequest>, res: Response) => {
  let reqAction = "新增管理";
  try {
    let insertRes = await insert(req.body)
    if (insertRes) {
      res.send({
        success: true,
        msg: "新增管理成功",
        data: null,
      });
    } else {
      res.send({
        success: false,
        msg: "用户名不可用",
        data: null,
      });
    }
  } catch (error) {
    generateErrorLog(reqAction, error);
    res.send({
      success: false,
      msg: "服务器出错",
      data: null,
    });
  }
}

// 更新管理
const updateManager = async (req: Request<any, any, ManagerType_UpdateRequest>, res: Response) => {
  let reqAction = "更新管理";
  try {
    let updateRes = await update(req.body)
    if (updateRes) {
      res.send({
        success: true,
        msg: "更新管理成功",
        data: null,
      });
    } else {
      res.send({
        success: false,
        msg: "用户名不可用",
        data: null,
      });
    }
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
  selectManager,
  insertManager,
  updateManager,
}