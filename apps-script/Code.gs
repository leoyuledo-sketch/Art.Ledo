/**
 * Ledo 联系表单 - Google Apps Script 后端
 *
 * 部署步骤：
 * 1. 前往 https://script.google.com 新建项目
 * 2. 将本文件内容粘贴到 Code.gs
 * 3. 点击「部署」→「新建部署」→ 类型选择「网页应用」
 * 4. 执行身份设为「我」，访问权限设为「所有人」
 * 5. 部署后复制网页应用网址，替换前端 ContactForm.vue 中的 SCRIPT_URL
 * 6. 每次修改 Code.gs 后需重新部署（版本管理）
 */

function doGet(e) {
  try {
    const name = e.parameter.name;
    const email = e.parameter.email;
    const message = e.parameter.message;

    if (!name || !email || !message) {
      return ContentService
        .createTextOutput(JSON.stringify({ success: false, error: '请填写所有必填字段' }))
        .setMimeType(ContentService.MimeType.JSON);
    }

    const recipient = 'carlng@ledoads.com';
    const subject = `[Ledo 咨询] 来自 ${name} 的项目需求`;
    const body = `
      <h2>Ledo 新咨询</h2>
      <table style="border-collapse:collapse;width:100%;font-family:Arial,sans-serif;">
        <tr><td style="padding:8px;border:1px solid #ddd;background:#f5f5f5;font-weight:bold;">姓名</td><td style="padding:8px;border:1px solid #ddd;">${name}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;background:#f5f5f5;font-weight:bold;">邮箱</td><td style="padding:8px;border:1px solid #ddd;">${email}</td></tr>
        <tr><td style="padding:8px;border:1px solid #ddd;background:#f5f5f5;font-weight:bold;">需求</td><td style="padding:8px;border:1px solid #ddd;">${message.replace(/\n/g, '<br>')}</td></tr>
      </table>
      <p style="color:#999;font-size:12px;margin-top:20px;">此邮件由 Ledo 官网联系表单自动发送</p>
    `;

    GmailApp.sendEmail(recipient, subject, '', {
      htmlBody: body,
      replyTo: email,
    });

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
