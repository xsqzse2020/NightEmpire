const fs = require("fs");

const topics = [
    "AI赚钱系统",
    "自动化工具",
    "SEO优化方法",
    "副业赚钱思路"
];

function generateHTML(topic) {
    return `
<!DOCTYPE html>
<html>
<head>
    <title>${topic} - Night Empire</title>
</head>
<body>

    <h1>${topic}</h1>

    <p>${topic} 自动生成内容页面</p>

    <a href="https://example.com/${topic}">赚钱链接</a>

</body>
</html>
`;
}

// 👉 保存成文件（关键升级）
topics.forEach(topic => {
    const html = generateHTML(topic);

    const fileName = `output/${topic}.html`;

    fs.writeFileSync(fileName, html);

    console.log("已生成：", fileName);
});