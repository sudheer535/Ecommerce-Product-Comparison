const axios = require('axios');
const cheerio = require('cheerio');

async function searchDuckDuckGo(domain, query) {
    try {
        const ddgUrl = 'https://html.duckduckgo.com/html/';
        const searchQ = `site:${domain} ${query}`;
        const formData = new URLSearchParams();
        formData.append('q', searchQ);

        const res = await axios.post(ddgUrl, formData.toString(), {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
            }
        });
        
        const $ = cheerio.load(res.data);
        const firstResult = $('.result__snippet').first().text();
        const firstResultTitle = $('.result__title').first().text();

        console.log(`[${domain}] Snippet:`, firstResult);
        console.log(`[${domain}] Title:`, firstResultTitle);

        const fullText = firstResult + " " + firstResultTitle;
        const priceRegex = /(?:₹|Rs\.?|INR)\s*([\d,]+)/i;
        const pMatch = fullText.match(priceRegex);
        
        if (pMatch) {
            console.log(`[${domain}] Price Found:`, pMatch[1]);
        } else {
            console.log(`[${domain}] No Price Found.`);
        }
        
    } catch (e) {
        console.error('Error for ' + domain + ':', e.message);
    }
}

async function run() {
    await searchDuckDuckGo('flipkart.com', 'iphone 16 pro');
    await searchDuckDuckGo('meesho.com', 'kurti');
}
run();
