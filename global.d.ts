declare global {
  // 通用
  // 通用筛选体
  type SelectType<T> = T | null;
  // 通用表格查询
  interface TableReqType {
    page: number;
    pageSize: number;
  };
  // 通用表格返回
  interface TableRspType<T> {
    total: number;
    data: Array<T>
  }
  // 布尔 0false1true
  type BooleanType = 0 | 1;

  // ------------------------------

  // 验证码表
  interface EmailCodeType {
    id: number;
    email: string;
    code: string;
    time: number;
  }
  // 接口
  // 获取验证码
  interface EmailCodeType_EmailCodeRequest {
    email: string;
  }

  // ------------------------------

  // 用户表
  interface UserType {
    id: number;
    email: string;
    password: string;
    userName: string;
    manager: BooleanType;
    enable: BooleanType;
    role: Array<number>;
    createAt: number;
    updateAt: number;
    loginAt: number;
  }
  // 接口
  // 登录
  interface UserType_LoginRequest {
    userName: string;
    password: string;
  }
  // 注册
  interface UserType_RegRequest {
    userName: string;
    password: string;
  }
  // 修改密码
  interface UserType_PwdRequest {
    email: string;
    code: string;
    password: string;
  }
  // 绑定邮箱
  interface UserType_BindRequest {
    id: number;
    email: string;
    code: string;
  }
  // 获取用户信息
  interface UserInfoMenuType {
    name: string;
    path: string;
    meta: {
      name: string;
      icon?: string;
    };
    children?: Array<UserInfoMenuType>;
  }
  interface UserType_InfoResponse {
    id: number;
    email: string;
    userName: string;
    manager: BooleanType;
    role: Array<string>;
    menu: Array<UserInfoMenuType>
  }

  // ------------------------------

  // 权限管理
  // 菜单树配置
  // 菜单表
  interface MenuType {
    id: number;
    parentId: number;
    enable: BooleanType;
    sort: number;
    name: string;
    path: string;
  }
  // 接口
  // 查询菜单树
  interface MenuType_SelectRequest extends TableReqType {
    parentId: SelectType<number>;
    enable: SelectType<BooleanType>;
    name: SelectType<string>;
    path: SelectType<string>;
  };
  type MenuType_SelectResponse = TableRspType<MenuType>;
  // 查询整个菜单树
  type MenuType_SelectAllResponse = Array<MenuType>;
  // 新增菜单
  interface MenuType_InsertRequest {
    parentId: number;
    sort: number;
    name: string;
    path: string;
  };
  // 更新菜单
  type MenuType_UpdateRequest = MenuType;
  
  // 角色管理
  // 角色表
  interface RoleType {
    id: number;
    name: string;
    desc: string;
    menu: Array<number>;
    enable: BooleanType;
  }
  // 查询角色
  interface RoleType_SelectRequest extends TableReqType {
    name: SelectType<string>;
    enable: SelectType<BooleanType>;
  };
  type RoleType_SelectResponse = TableRspType<RoleType>;
  // 新增角色
  interface RoleType_InsertRequest {
    name: string;
    desc: string;
    menu: Array<number>;
  };
  // 更新角色
  type RoleType_UpdateRequest = RoleType

  // 管理列表
  // 管理表
  type ManagerType = UserType;
  // 查询管理
  interface ManagerType_SelectRequest extends TableReqType {
    email: SelectType<string>;
    userName: SelectType<string>;
    manager: SelectType<BooleanType>;
    enable: SelectType<BooleanType>;
  };
  type ManagerType_SelectResponse = TableRspType<{
    id: number;
    email: string;
    userName: string;
    manager: BooleanType;
    enable: BooleanType;
    role: Array<number>;
    createAt: number;
    updateAt: number;
    loginAt: number;
  }>;
  // 新增管理
  interface ManagerType_InsertRequest {
    email: string;
    password: string;
    userName: string;
    manager: BooleanType;
    role: Array<number>;
  };
  // 更新管理
  interface ManagerType_UpdateRequest {
    id: number;
    email: string;
    password: string;
    userName: string;
    manager: BooleanType;
    enable: BooleanType;
    role: Array<number>;
  };

  // ------------------------------

  // 会员管理
  // 会员列表
  // 会员表
  interface MemberType {
    id: number;
    name: string;
    realName: string;
    avatar: string;
    account: number;
    email: string;
    phoneNumber: string;
    phoneModel: string;
    idCard: string;
    ip: string;
    client: string;
    address: string;
    gender: number;
    enable: BooleanType;
    createAt: number;
    updateAt: number;
  };
  // 查询会员
  interface MemberType_SelectRequest extends TableReqType {
    id: SelectType<number>;
    account: SelectType<number>;
    name: SelectType<string>;
    phoneNumber: SelectType<string>;
    enable: SelectType<BooleanType>;
  };
  type MemberType_SelectResponse = TableRspType<MemberType>;
  // 新增会员
  interface MemberType_InsertRequest {
    name: string;
    realName: string;
    avatar: string;
    account: number;
    email: string;
    phoneNumber: string;
    phoneModel: string;
    idCard: string;
    ip: string;
    client: string;
    address: string;
    gender: number;
  };
  // 更新会员
  interface MemberType_UpdateRequest {
    id: number;
    name: string;
    realName: string;
    avatar: string;
    account: number;
    email: string;
    phoneNumber: string;
    phoneModel: string;
    idCard: string;
    ip: string;
    client: string;
    address: string;
    gender: number;
    enable: BooleanType;
  };
}

export {};
