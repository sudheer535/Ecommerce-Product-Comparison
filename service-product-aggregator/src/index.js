const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

// Simplified In-Memory Cache to allow testing locally without Docker/Redis
const cache = {};

const scrapeDummyData = async (query) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    const encodedQ = encodeURIComponent(query);
    
    // Default fallback price range
    let minPrice = 500;
    let maxPrice = 5000;
    let variance = 250;
    
    const qLower = query.toLowerCase();
    
    // Keyword based price simulation
    if (qLower.includes('book') || qLower.includes('encyclopedia') || qLower.includes('animal') || qLower.includes('pen') || qLower.includes('pencil')) {
        minPrice = 120;
        maxPrice = 850;
        variance = 75;
    } else if (qLower.includes('phone') || qLower.includes('iphone') || qLower.includes('samsung') || qLower.includes('pixel')) {
        minPrice = 30000;
        maxPrice = 120000;
        variance = 4000;
    } else if (qLower.includes('laptop') || qLower.includes('macbook') || qLower.includes('dell')) {
        minPrice = 50000;
        maxPrice = 150000;
        variance = 5500;
    } else if (qLower.includes('shoe') || qLower.includes('sneaker') || qLower.includes('nike')) {
        minPrice = 1500;
        maxPrice = 8000;
        variance = 300;
    } else if (qLower.includes('kurti') || qLower.includes('sari') || qLower.includes('shirt') || qLower.includes('pant')) {
        minPrice = 300;
        maxPrice = 2500;
        variance = 150;
    }

    const basePrice = Math.floor(Math.random() * (maxPrice - minPrice)) + minPrice; 

    const allPlatforms = [
        { name: "Flipkart", price: basePrice, url: `https://www.flipkart.com/search?q=${encodedQ}`, rating: 4.7 },
        { name: "Amazon India", price: basePrice + Math.floor(Math.random() * variance) + 20, url: `https://www.amazon.in/s?k=${encodedQ}`, rating: 4.8 },
        { name: "Meesho", price: basePrice + Math.floor(Math.random() * variance) - 15, url: `https://www.meesho.com/search?q=${encodedQ}`, rating: 4.4 },
        { name: "Myntra", price: basePrice + Math.floor(Math.random() * variance) + 120, url: `https://www.myntra.com/${encodedQ}`, rating: 4.5 },
        { name: "Reliance Digital", price: basePrice + Math.floor(Math.random() * variance) + 400, url: `https://www.reliancedigital.in/search?q=${encodedQ}:relevance`, rating: 4.1 },
        { name: "Croma", price: basePrice + Math.floor(Math.random() * variance) + 60, url: `https://www.croma.com/searchB?q=${encodedQ}`, rating: 4.2 }
    ];

    const selectedPlatforms = allPlatforms.sort(() => Math.random() - 0.5).slice(0, 4);
    const actualBestPrice = Math.min(...selectedPlatforms.map(p => p.price));

    return {
        id: `prod_${Math.floor(Math.random() * 10000)}`,
        name: query,
        best_price: actualBestPrice,
        availability: "In Stock",
        platforms: selectedPlatforms
    };
};

app.get('/api/v1/products/search', async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) {
            return res.status(400).json({ success: false, message: "Query parameter 'q' is required" });
        }

        const cacheKey = `search:${q.toLowerCase()}`;
        
        if (cache[cacheKey]) {
            console.log("Serving from Cache");
            return res.json({ success: true, fromCache: true, data: cache[cacheKey] });
        }

        console.log("Scraping fresh data...");
        const result = await scrapeDummyData(q);

        const responsePayload = { query: q, results: [result] };
        cache[cacheKey] = responsePayload;

        res.json({ success: true, fromCache: false, data: responsePayload });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
});

app.listen(PORT, () => {
    console.log(`Product Aggregator Service running on port ${PORT}`);
});
