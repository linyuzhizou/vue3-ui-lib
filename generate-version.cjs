const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const { version } = require('element-plus');
const consola = require('consola');

function generateVersionFile() {
  try {
    consola.start('版本文件生成中...');
    // 把日期变为'YYYYMDDHHmmss'格式
    const date = new Date();
    const formattedDate = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}`;
    const versionInfo = {
      baseVersion: version,
      version: `${version}.${formattedDate}`,
      commit: execSync('git log -1 || echo "unknown"').toString().trim(),
      branch: execSync('git branch --show-current || echo "unknown"').toString().trim(),
      buildTime: String(date),
      buildTimestamp: Date.now()
    };
    
    const content = `
// 通过执行generate-version.cjs脚本自动生成，请勿手动修改！！！
// 在打包之前请先提交代码，确保commit信息正确！！！
const __VERSION_INFO__ = ${JSON.stringify(versionInfo, null, 2)};
export default __VERSION_INFO__;`;
    
    fs.writeFileSync(
      path.join(__dirname, './packages/version.ts'),
      content
    );
    
    consola.box('版本文件生成成功:'+versionInfo.version);
  } catch (error) {
    consola.error('生成版本文件失败:', error);
  }
}

generateVersionFile();