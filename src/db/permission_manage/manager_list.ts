import db from "..";
import bcrypt from "bcryptjs";

// 查询管理
export const select = async (params: ManagerType_SelectRequest): Promise<ManagerType_SelectResponse> => {
  const { page, pageSize, email, userName, manager, enable } = params;

  const query = db("user").select(
    "id",
    "email",
    "userName",
    "manager",
    "enable",
    "role",
    "createAt",
    "updateAt",
    "loginAt",
  );

  // 添加筛选条件
  if (email) {
    query.where("email", email);
  }
  if (userName) {
    query.where("userName", userName);
  }
  if (manager !== null && manager !== undefined) {
    query.where("manager", manager);
  }
  if (enable !== null && enable !== undefined) {
    query.where("enable", enable);
  }

  // 获取总数
  const totalQuery = query.clone().count("* as total").first();
  const totalResult = await totalQuery;
  const total = totalResult ? Number(totalResult.total) : 0;

  // 分页查询
  let data: Array<ManagerType> = await query
    .orderBy("id", "desc")
    .offset((page - 1) * pageSize)
    .limit(pageSize);

  for (let index = 0; index < data.length; index++) {
    data[index].role = JSON.parse(data[index].role as any)
  }

  return {
    total,
    data,
  };
}

// 新增管理
export const insert = async (data: ManagerType_InsertRequest) => {
  const { email, password, userName, manager, role } = data;

  // 先查询是否有相同userName
  const findRes: Array<ManagerType> = await db("user").where({ userName })

  if (findRes.length != 0) {
    return false;
  } else {
    // 加密密码
    const salt = bcrypt.genSaltSync(1);
    const pwd = await bcrypt.hash(password, salt);

    await db("user").insert({
      email,
      password: pwd,
      userName,
      manager,
      enable: 1,
      role: JSON.stringify(role),
      createAt: Date.now(),
      updateAt: Date.now(),
      loginAt: 0,
    })

    return true;
  }
}

// 更新管理
export const update = async (data: ManagerType_UpdateRequest) => {
  const { id, email, password, userName, manager, enable, role } = data;

  // 先查询是否有不同id相同userName
  const findRes: Array<ManagerType> = await db("user").where({ userName })

  if (findRes.length != 0 && findRes[0].id != id) {
    return false;
  } else {
    if (password) {
      // 加密密码
      const salt = bcrypt.genSaltSync(1);
      const pwd = await bcrypt.hash(password, salt);

      await db("user").where({ id }).update({
        email,
        password: pwd,
        userName,
        manager,
        enable,
        role: JSON.stringify(role),
        updateAt: Date.now(),
      })
    } else {
      await db("user").where({ id }).update({
        email,
        userName,
        manager,
        enable,
        role: JSON.stringify(role),
        updateAt: Date.now(),
      })
    }
    
    return true;
  }
}