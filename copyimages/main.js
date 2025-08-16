const fs = require('fs').promises;
const path = require('path');
const fsExtra = require('fs-extra'); // 需要安装此依赖

// 配置路径
const SOURCE_IMAGE = 'D:/images/img.png';
const TARGET_ROOT = 'D:/web-client/assets/images';
const SKIP_SKIN = ["66", "74"];

// 检查路径是否为数字命名的文件夹
function isNumberDirectory(dirName) {
    return /^\d+$/.test(dirName);
}

// 主函数
async function copyImages() {
    try {
        // 检查源图片是否存在
        await fs.access(SOURCE_IMAGE);
    } catch (err) {
        console.error(`错误：源图片 ${SOURCE_IMAGE} 不存在！`);
        process.exit(1);
    }

    try {
        // 读取目标根目录下的所有内容
        const items = await fs.readdir(TARGET_ROOT, { withFileTypes: true });

        // 遍历所有项目
        for (const item of items) {
            // 只处理目录且名称为数字的文件夹
            if (item.isDirectory() && isNumberDirectory(item.name) && !SKIP_SKIN.includes(item.name)) {
                const targetDir = path.join(TARGET_ROOT, item.name, 'vip');
                
                // 创建vip目录（如果不存在）
                await fsExtra.ensureDir(targetDir);
                
                // 复制图片
                const destPath = path.join(targetDir, path.basename(SOURCE_IMAGE));
                await fs.copyFile(SOURCE_IMAGE, destPath);
                
                console.log(`已复制到: ${destPath}`);
            }
        }

        console.log('复制操作完成！');
    } catch (err) {
        console.error('操作过程中发生错误：', err.message);
        process.exit(1);
    }
}

// 执行主函数
copyImages();
    