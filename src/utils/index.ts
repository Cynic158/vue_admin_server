import fs from 'fs';
import path from 'path';

const DEFAULTKEY = 'vueadmin'

function normalizeError(error: unknown) {
  if (error instanceof Error) {
    return JSON.stringify(
      {
        name: error.name,
        message: error.message,
        stack: error.stack,
      },
      null,
      2,
    );
  }

  if (typeof error === "object" && error !== null) {
    // 尽量保留原始结构
    return JSON.stringify(error, null, 2);
  }

  // string / number / boolean
  return String(error);
}

// 生成错误日志
const generateErrorLog = async (action: string, error: Error | unknown) => {
  try {
    // 1. 处理时间：格式化时间为「2026-03-23 17:44:10」格式（避免文件名非法字符）
    const now = new Date();
    const timestamp = now.toISOString(); // 完整时间（用于日志内容）
    // 格式化文件名：替换 T 为空格，去掉毫秒，替换冒号为-（避免Windows文件名非法）
    const fileName = now.toISOString()
      .replace('T', ' ')          // 把 T 换成空格
      .split('.')[0]              // 去掉毫秒部分
      .replace(/:/g, '-');        // 把冒号换成横线（Windows不允许文件名有:）
    const fileNameWithExt = `${fileName}.txt`;

    // 2. 确定 errorlog 文件夹路径（当前文件同级目录）
    const errorLogDir = path.join(__dirname, 'errorlog');

    // 3. 确保 errorlog 文件夹存在（不存在则创建）
    if (!fs.existsSync(errorLogDir)) {
      fs.mkdirSync(errorLogDir, { recursive: true }); // recursive: true 支持多级目录
    }

    // 4. 构造错误日志内容
    const errmsg = normalizeError(error);
    const errLogContent = `Error Report:
    Action: ${action}
    Timestamp: ${timestamp}
    Message: ${errmsg}
    ==============================\n`;

    // 5. 写入文件（使用 fs.promises 实现异步写入，符合 async/await 规范）
    const filePath = path.join(errorLogDir, fileNameWithExt);
    await fs.promises.writeFile(filePath, errLogContent, 'utf8');
    console.log("generate error log");
  } catch (error) {
    console.log("generate error log fail");
  }
};

// 生成邮箱验证码
const generateEmailCode = () => {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += Math.floor(Math.random() * 10);
  }
  return code;
};

export {
  DEFAULTKEY,
  generateErrorLog,
  generateEmailCode,
};
