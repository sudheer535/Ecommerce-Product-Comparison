const axios = require('axios');
const cheerio = require('cheerio');

async function search(platformName, domain, query) {
    try {
        const ddgUrl = 'https://lite.duckduckgo.com/lite/';
        const res = await axios.post(ddgUrl, `q=${encodeURIComponent('site:' + domain + ' ' + query + ' buy price')}`, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
            }
        });
        
        const $ = cheerio.load(res.data);
        const firstResult = $('tr').filter((i, el) => $(el).find('.result-snippet').length > 0).first();
        
        if (!firstResult) return null;
        
        const snippetText = firstResult.find('.result-snippet').text();
        const linkEl = firstResult.prev().find('a.result-url');
        const urlRaw = linkEl.attr('href'); // may be DDG redirect or direct
        
        // DuckDuckGo lite sometimes returns //duckduckgo.com/l/?uddg=...
        let finalUrl = urlRaw;
        if (urlRaw && urlRaw.includes('uddg=')) {
            const match = urlRaw.match(/uddg=([^&]+)/);
            if (match) {
                finalUrl = decodeURIComponent(match[1]);
            }
        }
        
        // Extract price
        const priceRegex = /(?:₹|Rs\.?|INR)\s*([\d,]+)/i;
        const pMatch = snippetText.match(priceRegex);
        
        return {
            name: platformName,
            url: finalUrl,
            priceStr: pMatch ? pMatch[1] : null,
            snippet: snippetText
        };
    } catch (e) {
        return { error: e.message };
    }
}

async function run() {
    const r1 = await search('Flipkart', 'flipkart.com', 'encyclopedia book animals');
    console.log(r1);
}
run();
