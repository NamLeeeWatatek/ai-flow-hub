const fs = require('fs');
const path = require('path');

const targetDir = 'd:/dify/web';

function replaceInFile(filePath) {
    const ext = path.extname(filePath);
    if (!['.json', '.ts', '.tsx', '.html', '.md'].includes(ext)) {
        return;
    }

    // Skip dependencies and build folders
    if (filePath.includes('node_modules') || filePath.includes('.next') || filePath.includes('dist')) {
        return;
    }

    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let modified = false;

        // Replace "Dify" -> "Watatek" globally
        if (content.includes('Dify')) {
            content = content.replace(/Dify/g, 'Watatek');
            modified = true;
        }

        // Replace dify with watatek ONLY in specific files (like components, not package.json or urls)
        // For safety, let's only do Dify -> Watatek which covers UI elements mostly!
        // We will do "dify" -> "watatek" with caution: like "Powered by dify" -> "Powered by watatek"
        if (content.match(/powered by dify/i)) {
            content = content.replace(/powered by dify/gi, 'powered by watatek');
            modified = true;
        }

        if (modified) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated: ${filePath}`);
        }
    } catch (e) {
        console.error(`Error processing ${filePath}: ${e.message}`);
    }
}

function processDirectory(directory) {
    const files = fs.readdirSync(directory);
    for (const file of files) {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            if (['node_modules', '.next', 'dist', '.git'].includes(file)) continue;
            processDirectory(fullPath);
        } else {
            replaceInFile(fullPath);
        }
    }
}

processDirectory(targetDir);
console.log('Replacement finished!');
