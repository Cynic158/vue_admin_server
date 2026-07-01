const emailConfig = {
  service: "qq",
  port: 465,
  secureConnection: true,
  auth: {
    user: "2070877718@qq.com",
    pass: "eruikwolvnercace",
  },
};

const getEmailParams = (email: string, code: string) => {
  return {
    from: `"VueAdminTemplate"<2070877718@qq.com>`,
    to: email,
    subject: "VueAdminTemplate 邮箱验证码",
    html: `
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <title>VueAdminTemplate 邮箱验证码</title>
    </head>
    <body>
    <div style="font-family: Arial, sans-serif; max-width: 360px; margin: 0 auto; padding: 20px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 0 12px rgba(0, 0, 0, 0.15); margin-top: 12px;">
        <div style="text-align: center; padding: 20px 0;">
        <h1 style="color: #333333; font-size: 24px; margin: 0;">邮箱验证码</h1>
        </div>
        <div style="padding: 20px; text-align: center;">
        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">您好！</p>
        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px; margin-bottom: 0;">您正在使用 VueAdminTemplate 相关的服务</p>
        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0; padding: 0;">以下是您的验证码：</p>
        <div style="display: inline-block; padding: 15px 30px; background-color: #007bff; color: #ffffff; font-size: 24px; font-weight: bold; border-radius: 4px; margin: 20px 0;">${code}</div>
        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">请在 5 分钟内使用该验证码完成验证。</p>
        <p style="color: #666666; font-size: 16px; line-height: 1.6; margin: 0 0 20px;">如果您未进行此操作，请忽略此邮件。</p>
        </div>
        <div style="text-align: center; padding: 20px 0; color: #999999; font-size: 14px;">
        <p style="margin: 0;">此邮件由系统自动发送，请勿直接回复。</p>
        </div>
    </div>
    </body>
    </html>
    `,
  };
};

export { emailConfig, getEmailParams };
