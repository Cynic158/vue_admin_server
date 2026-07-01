import { Request, Response } from "express";
import { generateErrorLog } from "../utils";
import { login, reg, emailCode, pwd, bindEmail, info } from "../db/user";

// 登录
const userLogin = async (
  req: Request<any, any, UserType_LoginRequest>,
  res: Response
) => {
  let reqAction = "登录";
  try {
    let loginRes = await login(req.body);
    if (loginRes == 'userName' || loginRes == 'password') {
      res.send({
        success: false,
        msg: "用户名或密码错误",
        data: null,
      });
    } else if (loginRes == 'enable') {
      res.send({
        success: false,
        msg: "此用户不可用",
        data: null,
      });
    } else {
      res.send({
        success: true,
        msg: "登录成功",
        data: loginRes,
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

// 注册
const userReg = async (
  req: Request<any, any, UserType_RegRequest>,
  res: Response
) => {
  let reqAction = "注册";
  try {
    let regRes = await reg(req.body);
    if (!regRes) {
      res.send({
        success: false,
        msg: "用户名已被使用",
        data: null,
      });
    } else {
      res.send({
        success: true,
        msg: "注册成功",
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
};

// 获取验证码
const getEmailCode = async (
  req: Request<any, any, EmailCodeType_EmailCodeRequest>,
  res: Response
) => {
  let reqAction = "获取验证码";
  try {
    let getRes = await emailCode(req.body.email);
    if (!getRes[0]) {
      if (getRes[1] == -1) {
        res.send({
          success: false,
          msg: "获取验证码失败",
          data: null,
        });
      } else {
        res.send({
          success: false,
          msg: `请在 ${getRes[1]} 秒后再尝试`,
          data: null,
        });
      }
    } else {
      res.send({
        success: true,
        msg: "获取成功，请注意查收",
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

// 修改密码
const userPwd = async (
  req: Request<any, any, UserType_PwdRequest>,
  res: Response
) => {
  let reqAction = "修改密码";
  try {
    let updateRes = await pwd(req.body);
    if (updateRes == "email") {
      res.send({
        success: false,
        msg: "用户不存在",
        data: null,
      });
    } else if (updateRes == "code") {
      res.send({
        success: false,
        msg: "验证码错误",
        data: null,
      });
    } else if (updateRes == "time") {
      res.send({
        success: false,
        msg: "验证码已过期",
        data: null,
      });
    } else {
      res.send({
        success: true,
        msg: "修改成功",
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
};

// 绑定邮箱
const userEmail = async (
  req: Request<any, any, UserType_BindRequest>,
  res: Response
) => {
  let reqAction = "绑定邮箱";
  try {
    let bindRes = await bindEmail(req.body)
    if (bindRes == 'email') {
      res.send({
        success: false,
        msg: "邮箱已被使用",
        data: null,
      });
    } else if (bindRes == 'code') {
      res.send({
        success: false,
        msg: "验证码错误",
        data: null,
      });
    } else if (bindRes == 'time') {
      res.send({
        success: false,
        msg: "验证码已过期",
        data: null,
      });
    } else {
      res.send({
        success: true,
        msg: "绑定成功",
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

// 获取用户信息
const userInfo = async (
  req: Request,
  res: Response
) => {
  let reqAction = "获取用户信息";
  try {
    let infoRes = await info(req.headers.authorization!.split(" ")[1])
    if (infoRes == "tokenerr") {
      res.send({
        success: false,
        msg: "token出错",
        data: null,
      });
    } else if (infoRes == "nouser") {
      res.send({
        success: false,
        msg: "用户不存在",
        data: null,
      });
    } else if (infoRes == "enable") {
      res.send({
        success: false,
        msg: "用户不可用",
        data: null,
      });
    } else {
      res.send({
        success: true,
        msg: "获取成功",
        data: infoRes,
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
  userLogin,
  userReg,
  getEmailCode,
  userPwd,
  userEmail,
  userInfo,
};
