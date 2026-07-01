import db from ".";
import bcrypt from "bcryptjs";
import { DEFAULTKEY, generateEmailCode } from "../utils";
import generateJWT from "jsonwebtoken";
import { emailConfig, getEmailParams } from "../utils/email";
import nodemailer from "nodemailer";

// 登录
export const login = async (account: UserType_LoginRequest) => {
  // 查询用户
  let users: Array<UserType> = await db("user").where({
    userName: account.userName,
  });
  if (users.length == 0) {
    // 用户不存在或者用户名错误
    return 'userName'
  }
  let user = users[0]
  if (!user.enable) {
    // 用户不可用
    return 'enable'
  }
  // 匹配密码
  let compareResult = await bcrypt.compare(
    account.password,
    user.password
  );
  if (!compareResult) {
    return 'password'
  }

  // 更新登录时间
  await db("user").where({ id: user.id }).update({
    loginAt: Date.now(),
  })

  let token = generateJWT.sign({id: user.id}, DEFAULTKEY)
  return token;
}

// 注册
export const reg = async (account: UserType_RegRequest) => {
  // 检查用户名有没有被占用
  let userExist: Array<UserType> = await db("user").where({
    userName: account.userName,
  });

  if (userExist.length != 0) {
    // 用户名不可用
    return false;
  } else {
    // 通过，写入用户
    // 加密密码
    const salt = bcrypt.genSaltSync(1);
    let password = await bcrypt.hash(account.password, salt);

    let data = {
      email: "",
      password: password,
      userName: account.userName,
      manager: 0,
      enable: 1,
      role: "[]",
      createAt: Date.now(),
      updateAt: Date.now(),
      loginAt: 0,
    };

    await db("user").insert(data);
    return true;
  }
};

// 获取验证码
export const emailCode = async (email: string) => {
  let codeExist: Array<EmailCodeType> = await db("emailcode").where({
    email,
  });

  let code = generateEmailCode();
  let time = Date.now();
  if (codeExist.length == 0) {
    await db("emailcode").insert({
      email,
      code,
      time,
    });
  } else {
    // 检查是否频繁请求
    let timeDifference = Math.floor((Date.now() - codeExist[0].time) / 1000);
    if (timeDifference < 60) {
      return [false, 60 - timeDifference];
    } else {
      await db("emailcode")
        .where({
          id: codeExist[0].id,
        })
        .update({
          email,
          code,
          time,
        });
    }
  }

  // 发送邮件
  let transporter = nodemailer.createTransport(emailConfig);
  let mailOptions = getEmailParams(email, code);

  // 使用 Promise 封装 sendMail
  let sendPromise = new Promise<(number | boolean)[]>((resolve) => {
    transporter.sendMail(mailOptions, function (err, _info) {
      if (err) {
        resolve([false, -1]); // 发送失败
      } else {
        resolve([true, 0]); // 发送成功
      }
    });
  });
  let sendRes = await sendPromise;
  return sendRes;
};

// 修改密码
export const pwd = async (account: UserType_PwdRequest) => {
  // 检查邮箱是否存在
  let emailExist: Array<UserType> = await db("user").where({
    email: account.email,
  });

  if (emailExist.length == 0) {
    // 邮箱未注册
    return "email";
  } else {
    // 检查验证码
    let codeExist: Array<EmailCodeType> = await db("emailcode").where({
      email: account.email,
    });

    if (codeExist.length == 0) {
      // 没点发验证码
      return "code";
    } else if (codeExist[0].code != account.code) {
      // 验证码有误
      return "code";
    } else if (Date.now() - Number(codeExist[0].time) > 300000) {
      // 验证码超过5分钟，过期
      return "time";
    } else {
      // 通过，更新密码
      // 加密密码
      const salt = bcrypt.genSaltSync(1);
      let password = await bcrypt.hash(account.password, salt);

      await db("user").where({ id: emailExist[0].id }).update({
        password,
        updateAt: Date.now(),
      });
      return "done";
    }
  }
};

// 绑定邮箱
export const bindEmail = async (account: UserType_BindRequest) => {
  // 先检查邮箱是否被占用
  let emailExist: Array<UserType> = await db("user").where({
    email: account.email,
  });

  if (emailExist.length != 0) {
    // 邮箱已被占用
    return 'email'
  }
  // 检查验证码
  let codeExist: Array<EmailCodeType> = await db("emailcode").where({
    email: account.email,
  });

  if (codeExist.length == 0) {
    // 没点发验证码
    return "code";
  } else if (codeExist[0].code != account.code) {
    // 验证码有误
    return "code";
  } else if (Date.now() - Number(codeExist[0].time) > 300000) {
    // 验证码超过5分钟，过期
    return "time";
  } else {
    // 通过，绑定邮箱
    await db("user").where({ id: account.id }).update({
      email: account.email,
      updateAt: Date.now(),
    });
    return "done";
  }
}

// 获取用户信息
export const info = async (token: string): Promise<UserType_InfoResponse | "nouser" | "enable" | "tokenerr"> => {
  // 1. 解析token并验证
  const tokenData = generateJWT.verify(token, DEFAULTKEY) as { id: number };
  if (!tokenData.id) {
    return "tokenerr";
  }

  // 2. 查询用户基础信息
  const selectRes: Array<UserType> = await db("user").where({ id: tokenData.id });
  if (selectRes.length === 0) {
    return "nouser";
  }
  const user = selectRes[0];
  if (!user.enable) {
    return "enable";
  }

  // 3. 提取用户角色ID数组，查询可用角色（enable=1）
  const userRoleIds: Array<number> = JSON.parse(user.role as any);
  if (userRoleIds.length === 0) {
    // 无角色时返回空角色名和空菜单
    return {
      id: user.id,
      email: user.email,
      userName: user.userName,
      manager: user.manager,
      role: [],
      menu: []
    };
  }

  // 查询enable=1的角色
  const roles: Array<RoleType> = await db("role")
    .whereIn("id", userRoleIds)
    .andWhere({ enable: 1 });

  // 提取角色名（用于返回的role字段）
  const roleNames = roles.map(role => role.name);

  // 4. 提取所有角色关联的菜单ID，去重并查询可用菜单（enable=1）
  // 收集所有角色的菜单ID并去重
  const menuIds = Array.from(
    new Set(roles.flatMap(role => JSON.parse(role.menu as any) || []))
  );
  let menus: Array<MenuType> = [];
  if (menuIds.length > 0) {
    // 查询enable=1的菜单，并按sort升序排列
    menus = await db("menu")
      .whereIn("id", menuIds)
      .andWhere({ enable: 1 })
      .orderBy("sort", "asc");
  }

  // 5. 构建菜单树形结构（按parentId、sort组织）
  const buildMenuTree = (menuList: Array<MenuType>): Array<UserInfoMenuType> => {
    // 第一步：将菜单转成Map，方便查找
    const menuMap = new Map<number, UserInfoMenuType>();
    menuList.forEach(menu => {
      menuMap.set(menu.id, {
        name: menu.path,
        path: menu.path,
        meta: {
          name: menu.name
        },
        children: []
      });
    });

    // 第二步：按parentId构建父子关系
    const rootMenus: Array<UserInfoMenuType> = [];
    menuList.forEach(menu => {
      const menuItem = menuMap.get(menu.id);
      if (!menuItem) return;

      if (menu.parentId === 0) {
        // parentId为0的是根菜单
        rootMenus.push(menuItem);
      } else {
        // 子菜单添加到父菜单的children中
        const parentMenu = menuMap.get(menu.parentId);
        parentMenu?.children?.push(menuItem);
      }
    });

    // 第三步：对每个菜单的children按sort升序排序（sort越小越靠前）
    const sortChildren = (menus: Array<UserInfoMenuType>) => {
      menus.forEach(menu => {
        if (menu.children && menu.children.length > 0) {
          // 先按sort排序子菜单
          menu.children.sort((a, b) => {
            // 找到原菜单的sort值用于排序
            const aMenu = menuList.find(m => m.path === a.path);
            const bMenu = menuList.find(m => m.path === b.path);
            return (aMenu?.sort || 0) - (bMenu?.sort || 0);
          });
          // 递归排序子菜单的子菜单
          sortChildren(menu.children);
        }
      });
      // 根菜单也按sort排序
      return menus.sort((a, b) => {
        const aMenu = menuList.find(m => m.path === a.path);
        const bMenu = menuList.find(m => m.path === b.path);
        return (aMenu?.sort || 0) - (bMenu?.sort || 0);
      });
    };

    return sortChildren(rootMenus);
  };

  // 递归清除空children
  const clearEmptyChildren = (treeList: Array<UserInfoMenuType>): Array<UserInfoMenuType> => {
    return treeList.map(item => {
      const processedChildren = clearEmptyChildren(item.children!);
      const newItem = { ...item };
      if (processedChildren.length === 0) {
        delete newItem.children;
      } else {
        newItem.children = processedChildren;
      }
      return newItem;
    });
  };

  // 生成最终的菜单树形结构
  const menuTree = buildMenuTree(menus);
  // 清理空数组children
  const finalMenuTree = clearEmptyChildren(menuTree);

  // 6. 组装最终返回数据
  const result: UserType_InfoResponse = {
    id: user.id,
    email: user.email,
    userName: user.userName,
    manager: user.manager,
    role: roleNames,
    menu: finalMenuTree
  };

  return result;
};