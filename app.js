const topics = [
    "AI赚钱系统",
    "自动化工具",
    "SEO优化方法",
    "副业赚钱思路"
];

const affiliateLinks = {
    "AI赚钱系统": "https://example.com/ai",
    "自动化工具": "https://example.com/auto",
    "SEO优化方法": "https://example.com/seo",
    "副业赚钱思路": "https://example.com/side"
};

function generateArticle(topic) {

    const angle = [
        "实战应用指南",
        "底层逻辑拆解",
        "完整流程分析"
    ][Math.floor(Math.random() * 3)];

    const link = affiliateLinks[topic];

    return `
========================

# ${topic} - ${angle}

## 1. 概述
${topic} 是一个可以赚钱的方向。

## 2. 核心内容
围绕 ${topic} 构建系统化方法。

## 3. 变现方式
点击链接获取工具： ${link}

## 4. 实战步骤
- 理解${topic}
- 使用相关工具
- 优化流程

## 5. 总结
Night Empire V2 自动赚钱结构已启动。

========================
`;
}

function run() {
    console.log("🚀 Night Empire V2 Starting...\n");

    topics.forEach(topic => {
        console.log(generateArticle(topic));
    });

    console.log("\n💰 Monetization layer added.");
}

run();