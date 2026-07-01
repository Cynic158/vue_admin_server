import db from "..";

// 查询会员
export const select = async (params: MemberType_SelectRequest): Promise<MemberType_SelectResponse> => {
  const { page, pageSize, id, account, name, phoneNumber, enable } = params;

  const query = db("member");

  // 添加筛选条件
  if (id) {
    query.where("id", id);
  }
  if (account) {
    query.where("account", account);
  }
  if (name) {
    query.where("name", name);
  }
  if (phoneNumber) {
    query.where("phoneNumber", phoneNumber);
  }
  if (enable !== null && enable !== undefined) {
    query.where("enable", enable);
  }

  // 获取总数
  const totalQuery = query.clone().count("* as total").first();
  const totalResult = await totalQuery;
  const total = totalResult ? Number(totalResult.total) : 0;

  // 分页查询
  let data: Array<MemberType> = await query
    .orderBy("id", "desc")
    .offset((page - 1) * pageSize)
    .limit(pageSize);

  return {
    total,
    data,
  };
}

// 新增会员
export const insert = async (data: MemberType_InsertRequest) => {
  const { name, realName, account, address, avatar, email, phoneModel, phoneNumber, idCard, ip, client, gender } = data;

  await db("member").insert({
    name,
    realName,
    account,
    address,
    avatar,
    email,
    phoneModel,
    phoneNumber,
    idCard,
    ip,
    client,
    gender,
    createAt: Date.now(),
    updateAt: Date.now(),
  })
}

// 更新会员
export const update = async (data: MemberType_UpdateRequest) => {
  const { name, realName, account, address, avatar, email, phoneModel, phoneNumber, idCard, ip, client, gender, id, enable } = data;

  await db("member").where({ id }).update({
    name,
    realName,
    account,
    address,
    avatar,
    email,
    phoneModel,
    phoneNumber,
    idCard,
    ip,
    client,
    gender,
    enable,
    updateAt: Date.now(),
  })
}