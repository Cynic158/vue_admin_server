import db from "..";

// 查询角色
export const select = async (params: RoleType_SelectRequest): Promise<RoleType_SelectResponse> => {
  const { page, pageSize, name, enable } = params;

  const query = db("role");

  // 添加筛选条件
  if (name) {
    query.where("name", name);
  }
  if (enable !== null && enable !== undefined) {
    query.where("enable", enable);
  }

  // 获取总数
  const totalQuery = query.clone().count("* as total").first();
  const totalResult = await totalQuery;
  const total = totalResult ? Number(totalResult.total) : 0;

  // 分页查询
  let data: Array<RoleType> = await query
    .orderBy("id", "desc")
    .offset((page - 1) * pageSize)
    .limit(pageSize);
  
  for (let index = 0; index < data.length; index++) {
    data[index].menu = JSON.parse(data[index].menu as any)
  }

  return {
    total,
    data,
  };
}

// 新增角色
export const insert = async (data: RoleType_InsertRequest) => {
  const { name, desc, menu } = data;

  await db("role").insert({
    name,
    desc,
    menu: JSON.stringify(menu),
    enable: 1,
  })
}

// 更新角色
export const update = async (data: RoleType_UpdateRequest) => {
  const { id, name, desc, menu, enable } = data;

  await db("role").where({ id }).update({
    name,
    desc,
    menu: JSON.stringify(menu),
    enable,
  })
}