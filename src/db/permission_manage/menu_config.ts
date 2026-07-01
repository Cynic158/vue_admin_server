import db from "..";

// 查询菜单
export const select = async (params: MenuType_SelectRequest): Promise<MenuType_SelectResponse> => {
  const { page, pageSize, parentId, enable, name, path } = params;

  const query = db("menu");

  // 添加筛选条件
  if (parentId || parentId === 0) {
    query.where("parentId", parentId);
  }
  if (enable !== null && enable !== undefined) {
    query.where("enable", enable);
  }
  if (name) {
    query.where("name", name);
  }
  if (path) {
    query.where("path", path);
  }

  // 获取总数
  const totalQuery = query.clone().count("* as total").first();
  const totalResult = await totalQuery;
  const total = totalResult ? Number(totalResult.total) : 0;

  // 分页查询
  const data: Array<MenuType> = await query
    .orderBy("id", "desc")
    .offset((page - 1) * pageSize)
    .limit(pageSize);

  return {
    total,
    data,
  };
};

// 查询菜单
export const selectAll = async () => {
  const res: MenuType_SelectAllResponse = await db("menu")
  return res
}

// 新增菜单
export const insert = async (data: MenuType_InsertRequest) => {
  const { parentId, sort, name, path } = data;

  // 先查询是否有相同path
  const findRes: Array<MenuType> = await db("menu").where({ path })

  if (findRes.length != 0) {
    return false;
  } else {
    await db("menu").insert({
      parentId,
      name,
      path,
      sort,
      enable: 1,
    })

    return true;
  }
}

// 更新菜单
export const update = async (data: MenuType_UpdateRequest) => {
  const { id, parentId, name, path, sort, enable } = data;

  // 先查询是否有不同id相同path
  const findRes: Array<MenuType> = await db("menu").where({ path })

  if (findRes.length != 0 && findRes[0].id != id) {
    return false;
  } else {
    await db("menu").where({ id }).update({
      parentId,
      name,
      path,
      sort,
      enable,
    })

    return true;
  }
}