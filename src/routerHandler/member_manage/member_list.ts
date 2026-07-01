import { Request, Response } from "express";
import { generateErrorLog } from "../../utils";
import { select, insert, update } from "../../db/member_manage/member_list";

// 查询会员
const selectMember = async (req: Request<any, any, MemberType_SelectRequest>, res: Response) => {
  let reqAction = "查询会员";
  try {
    let selectRes = await select(req.body)
    res.send({
      success: true,
      msg: "查询会员成功",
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

// 新增会员
const insertMember = async (req: Request<any, any, MemberType_InsertRequest>, res: Response) => {
  let reqAction = "新增会员";
  try {
    await insert(req.body)
    res.send({
      success: true,
      msg: "新增会员成功",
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

// 更新会员
const updateMember = async (req: Request<any, any, MemberType_UpdateRequest>, res: Response) => {
  let reqAction = "更新会员";
  try {
    await update(req.body)
    res.send({
      success: true,
      msg: "更新会员成功",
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
  selectMember,
  insertMember,
  updateMember,
}