import { Request, Response } from "express";
import { generateErrorLog } from "../../utils";
import { select, selectAll, insert, update } from "../../db/permission_manage/menu_config";

// 查询菜单
const selectMenu = async (req: Request<any, any, MenuType_SelectRequest>, res: Response) => {
  let reqAction = "查询菜单";
  try {
    let selectRes = await select(req.body)
    res.send({
      success: true,
      msg: "查询菜单成功",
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
// 查询全部菜单
const selectAllMenu = async (_req: Request, res: Response) => {
  let reqAction = "查询全部菜单";
  try {
    let selectRes = await selectAll()
    res.send({
      success: true,
      msg: "查询全部菜单成功",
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

// 新增菜单
const insertMenu = async (req: Request<any, any, MenuType_InsertRequest>, res: Response) => {
  let reqAction = "新增菜单";
  try {
    let insertRes = await insert(req.body)
    if (insertRes) {
      res.send({
        success: true,
        msg: "新增菜单成功",
        data: null,
      });
    } else {
      res.send({
        success: false,
        msg: "已有相同路由菜单",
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

// 更新菜单
const updateMenu = async (req: Request<any, any, MenuType_UpdateRequest>, res: Response) => {
  let reqAction = "更新菜单";
  try {
    let updateRes = await update(req.body)
    if (updateRes) {
      res.send({
        success: true,
        msg: "更新菜单成功",
        data: null,
      });
    } else {
      res.send({
        success: false,
        msg: "已有相同路由菜单",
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
  selectMenu,
  selectAllMenu,
  insertMenu,
  updateMenu,
}