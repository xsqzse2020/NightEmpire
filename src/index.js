const { generateArticle } = require('./ai/contentGenerator');

const topics = [
    "AI Writing",
    "SEO Tools",
    "Automation Tools"
];

topics.forEach(topic => {
    const article = generateArticle(topic);
    console.log("\n====================\n");
    console.log(article);
});
