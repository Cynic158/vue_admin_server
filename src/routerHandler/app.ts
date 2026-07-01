import { Request, Response } from "express";
import { generateErrorLog } from "../utils";
import multiparty from "multiparty";
import fs from "fs/promises";
import path from "path";

// 上传图片
const uploadImage = async (req: Request, res: Response) => {
  let reqAction = "上传图片";
  try {
    let form = new multiparty.Form({
      uploadDir: "./static/img",
    });
    form.parse(req, function (error, _fields, files) {
      if (error) {
        generateErrorLog(reqAction, error);
        res.send({
          success: false,
          msg: "服务器出错",
          data: null,
        });
      } else {
        // 获取上传的文件信息
        const file = files.file![0];
        const tempPath = file.path; // 临时文件路径
        const parsePath = path.parse(tempPath);
        const tempExt = parsePath.ext.toLowerCase();

        let time = new Date();
        let timestamp = time.getTime();
        const newFilePath = path.join(
          "static/img",
          timestamp.toString() + tempExt
        );
        fs.rename(tempPath, newFilePath)
          .then(() => {
            res.send({
              success: true,
              msg: "上传成功",
              data: "/img/" + timestamp.toString() + tempExt,
            });
          })
          .catch((error) => {
            generateErrorLog(reqAction, error);
            res.send({
              success: false,
              msg: "重命名文件出错",
              data: null,
            });
          });
      }
    })
  } catch (error) {
    generateErrorLog(reqAction, error);
    res.send({
      success: false,
      msg: "服务器出错",
      data: null,
    });
  }
}

// 上传文件
const uploadFile = async (req: Request, res: Response) => {
  let reqAction = "上传文件";
  try {
    let form = new multiparty.Form({
      uploadDir: "./static/file",
    });
    form.parse(req, function (error, _fields, files) {
      if (error) {
        generateErrorLog(reqAction, error);
        res.send({
          success: false,
          msg: "服务器出错",
          data: null,
        });
      } else {
        // 获取上传的文件信息
        const file = files.file![0];
        const tempPath = file.path; // 临时文件路径
        const parsePath = path.parse(tempPath);
        const tempExt = parsePath.ext.toLowerCase();

        let time = new Date();
        let timestamp = time.getTime();
        const newFilePath = path.join(
          "static/file",
          timestamp.toString() + tempExt
        );
        fs.rename(tempPath, newFilePath)
          .then(() => {
            res.send({
              success: true,
              msg: "上传成功",
              data: "/file/" + timestamp.toString() + tempExt,
            });
          })
          .catch((error) => {
            generateErrorLog(reqAction, error);
            res.send({
              success: false,
              msg: "重命名文件出错",
              data: null,
            });
          });
      }
    })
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
  uploadImage,
  uploadFile,
}