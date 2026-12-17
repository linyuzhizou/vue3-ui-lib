#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import consola from 'consola';

const root = process.cwd();
const targetFile = path.join(root, 'packages', 'el.ts');

function makeContent(epExportsArr, iconExportsArr) {
  const epPart = (epExportsArr && epExportsArr.length)
    ? (`// 通过执行generate-el.mjs脚本自动生成，请勿手动修改！！！\n\n` + 
        `import {\n${epExportsArr.map(e => `  ${e}`).join(',\n')}\n} from 'element-plus';\n\n` +
       `export {\n${epExportsArr.map(name => {
         if (/^El/.test(name)) return `  ${name} as ${name.replace(/^El/, 'Y')}`;
         return `  ${name}`;
       }).join(',\n')}\n};\n`)
    : '';

  const iconPart = (iconExportsArr && iconExportsArr.length)
    ? (`import {\n${iconExportsArr.map(e => `  ${e}`).join(',\n')}\n} from '@element-plus/icons-vue';\n\n` +
       `export {\n${iconExportsArr.map(name => `  ${name}`).join(',\n')}\n};\n`)
    : '';

  return epPart + (epPart && iconPart ? '\n' : '') + iconPart;
}

async function main() {
  try {
    consola.start('el.ts文件生成中...');
    // 读取 packages/components/index.ts，解析出已有的 Y 开头导出，避免重复生成
    const compsIndexPath = path.join(root, 'packages', 'components', 'index.ts');
    let existingYSet = new Set();
    try {
      const compsContent = fs.readFileSync(compsIndexPath, 'utf8');
      // 去除注释（块注释和行注释），确保被注释掉的导出不会被当作已存在导出
      const uncommented = compsContent
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/\/\/.*$/gm, '');
      // 匹配花括号内的导出项，比如: { default as YForm, YFormItem }
      const braceRe = /\{([^}]+)\}/g;
      let bm;
      while ((bm = braceRe.exec(uncommented)) !== null) {
        const inner = bm[1];
        inner.split(',').forEach(item => {
          const nameMatch = item.match(/(Y[\w\d_]*)/);
          if (nameMatch && nameMatch[1]) {
            existingYSet.add(nameMatch[1].trim());
          }
        });
      }
    } catch (e) {
      // 如果读取失败，保持 existingYSet 为空（不会过滤任何内容）
    }

    const mod = await import('element-plus');
    const iconsMod = await import('@element-plus/icons-vue');

    const rawKeys = Object.keys(mod).filter(k => k !== 'default' && k !== '__esModule');
    const iconKeys = Object.keys(iconsMod).filter(k => k !== 'default' && k !== '__esModule');

    const exportsArr = Array.from(new Set(rawKeys)).sort();
    const iconArr = Array.from(new Set(iconKeys)).sort();

    // 过滤掉那些会被映射成已存在的 Y* 导出的 El* 项
    const filteredExports = exportsArr.filter(name => {
      if (/^El/.test(name)) {
        const mapped = name.replace(/^El/, 'Y');
        if (existingYSet.has(mapped)) return false;
      }
      return true;
    });

    const content = makeContent(filteredExports, iconArr);
    fs.writeFileSync(targetFile, content, 'utf-8');
    consola.success(`成功生成文件: ${targetFile}`);
    consola.success(`element-plus 原始导出 ${exportsArr.length} 个，过滤后 ${filteredExports.length} 个`);
    consola.success(`icons-vue 共处理 ${iconArr.length} 个导出`);
  } catch (err) {
    consola.error('生成失败:', err.message || err);
    process.exitCode = 1;
  }
}

main();
