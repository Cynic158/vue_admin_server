import express, {
  Request,
  Response,
  NextFunction,
  ErrorRequestHandler,
} from "express";
import { expressjwt } from "express-jwt";
import bodyParser from "body-parser";
import cors from "cors";
import { generateErrorLog, DEFAULTKEY } from "./utils";
import userRouter from "./router/user";
import appRouter from "./router/app";
import menuConfigRouter from "./router/permission_manage/menu_config";
import roleManageRouter from "./router/permission_manage/role_manage";
import managerListRouter from "./router/permission_manage/manager_list";
import memberListRouter from "./router/member_manage/member_list";
import path from "path";
import db from "./db";

const app = express();
app.use(cors());

app.use(bodyParser.urlencoded({ limit: "30mb", extended: false }));
app.use(bodyParser.json({ limit: "30mb" }));

app.use("/vueadmin", express.static("./vueadminDist"));
app.get("/vueadmin/*", (_req, res) => {
  res.sendFile(path.resolve(__dirname, "./vueadminDist/index.html"));
});

// 字体资源
app.use("/static/font", express.static("./static/font"));
// 图像资源
app.use("/static/img", express.static("./static/img"))
// 文件资源
app.use("/static/file", express.static("./static/file"))

// token验证
app.use(
  expressjwt({ secret: DEFAULTKEY, algorithms: ["HS256"] }).unless({
    path: [
      // 排除特定接口
      /\/login/i,
      /\/reg/i,
      /\/emailcode/i,
      /\/pwd/i,
      // 排除静态资源
      /\.(css|js|png|jpg|jpeg|gif|ttf|apk|exe|mp4|svg|webp)$/i,
    ],
  })
);

// 模拟延迟
const delayMiddleware = (_req: Request, _res: Response, next: NextFunction) => {
  setTimeout(next, 1500); // 延迟 1500 毫秒（1.5秒）
};
app.use(delayMiddleware);

// 用户路由
app.use("/api/user", userRouter);
// 通用路由
app.use("/api/app", appRouter);
// 菜单路由
app.use("/api/permission/menu", menuConfigRouter);
// 角色路由
app.use("/api/permission/role", roleManageRouter);
// 管理路由
app.use("/api/permission/manager", managerListRouter);
// 用户路由
app.use("/api/member_manage/member_list", memberListRouter);

// 全局错误处理
app.use(
  (
    err: ErrorRequestHandler,
    _req: Request,
    res: Response,
    _next: NextFunction
  ) => {
    let reqAction = "全局错误";
    if (err.name == "UnauthorizedError") {
      res.send({
        success: false,
        msg: "登录已过期",
        data: null,
      });
    } else {
      generateErrorLog(reqAction, err);
      res.send({
        success: false,
        msg: "服务器出错",
        data: null,
      });
    }
  }
);

async function initDatabase() {
  try {
    // 检查用户表是否存在
    const hasUserTable = await db.schema.hasTable("user");
    if (!hasUserTable) {
      // 不存在则创建表，严格匹配UserType接口
      await db.schema.createTable("user", (table) => {
        table.increments("id").primary(); // 自增id
        table.text("email").notNullable(); // 邮箱（text类型）
        table.text("password").notNullable(); // 密码（text类型）
        table.string("userName", 255).notNullable(); // 用户名（varchar255）
        table.tinyint("manager").notNullable().defaultTo(0); // 是否为管理员（tinyint对应BooleanType）
        table.tinyint("enable").notNullable().defaultTo(1); // 是否启用（tinyint对应BooleanType）
        table.json("role").notNullable(); // 角色（json类型对应Array<number>）
        table.bigint("createAt").notNullable(); // 创建时间戳（bigint）
        table.bigint("updateAt").notNullable(); // 更新时间戳（bigint）
        table.bigint("loginAt").notNullable(); // 登录时间戳（bigint）
      });
      console.log("user表创建成功");
    } else {
      console.log("user表已存在，无需创建");
    }
    // 检查邮箱表是否存在
    const hasEmailCodeTable = await db.schema.hasTable("emailcode");
    if (!hasEmailCodeTable) {
      await db.schema.createTable("emailcode", (table) => {
        table.increments("id").primary(); // 自增id
        table.text("email").notNullable(); // 邮箱（text类型）
        table.string("code", 50).notNullable(); // 验证码（varchar50）
        table.bigint("time").notNullable(); // 创建时间戳（bigint）
      })
      console.log("emailcode表创建成功");
    } else {
      console.log("emailcode表已存在，无需创建");
    }
    // 检查菜单表是否存在
    const hasMenuTable = await db.schema.hasTable("menu");
    if (!hasMenuTable) {
      await db.schema.createTable("menu", (table) => {
        table.increments("id").primary(); // 自增id
        table.integer("parentId").notNullable(); // 父级id
        table.tinyint("enable").notNullable().defaultTo(1); // 是否启用（tinyint对应BooleanType）
        table.integer("sort").notNullable(); // 排序
        table.string("name", 255).notNullable(); // 菜单名（varchar255）
        table.text("path").notNullable(); // 路径（text类型）
      })
      console.log("menu表创建成功");
    } else {
      console.log("menu表已存在，无需创建");
    }
    // 检查角色表是否存在
    const hasRoleTable = await db.schema.hasTable("role");
    if (!hasRoleTable) {
      await db.schema.createTable("role", (table) => {
        table.increments("id").primary(); // 自增id
        table.string("name", 255).notNullable(); // 角色名（varchar255）
        table.text("desc").notNullable(); // 描述（text类型）
        table.json("menu").notNullable(); // 可用菜单（json类型对应Array<number>）
        table.tinyint("enable").notNullable().defaultTo(1); // 是否启用（tinyint对应BooleanType）
      })
      console.log("role表创建成功");
    } else {
      console.log("role表已存在，无需创建");
    }
    // 检查会员表是否存在
    const hasMemberTable = await db.schema.hasTable("member");
    if (!hasMemberTable) {
      await db.schema.createTable("member", (table) => {
        table.increments("id").primary();
        table.string("name", 255).notNullable();
        table.string("realName", 255).notNullable();
        table.string("avatar", 255).notNullable();
        table.bigint("account").notNullable();
        table.text("email").notNullable();
        table.string("phoneNumber", 255).notNullable();
        table.string("phoneModel", 255).notNullable();
        table.string("idCard", 255).notNullable();
        table.string("ip", 255).notNullable();
        table.string("client", 255).notNullable();
        table.text("address").notNullable();
        table.integer("gender").notNullable();
        table.tinyint("enable").notNullable().defaultTo(1);
        table.bigint("createAt").notNullable();
        table.bigint("updateAt").notNullable();
      })
      console.log("member表创建成功");
    } else {
      console.log("member表已存在，无需创建");
    }
  } catch (error) {
    console.error("初始化user表失败：", error);
    throw error; // 表创建失败则终止服务启动
  }
}

initDatabase()
  .then(() => {
    app.listen(80, () => {
      console.log("服务启动成功，挂载于http://127.0.0.1");
    });
  })
  .catch((err) => {
    console.error("服务启动失败：", err);
    process.exit(1); // 初始化失败退出进程
  });