const express = require('express');
const cors = require('cors');
const gsmarena = require('./index');

const app = express();
app.use(cors());

const path = require('path');

// Documentation endpoint
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Catalog routes
app.get('/api/brands', async (req, res) => {
    try {
        const brands = await gsmarena.catalog.getBrands();
        res.json(brands);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/brands/:id', async (req, res) => {
    try {
        const devices = await gsmarena.catalog.getBrand(req.params.id);
        res.json(devices);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/devices/:id', async (req, res) => {
    try {
        const device = await gsmarena.catalog.getDevice(req.params.id);
        res.json(device);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Search routes
app.get('/api/search', async (req, res) => {
    try {
        const query = req.query.query || req.query.q;
        const results = await gsmarena.search.search(query);
        res.json(results);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/search-by-price', async (req, res) => {
    try {
        const min = req.query.min || 0;
        const max = req.query.max || 0;
        const results = await gsmarena.search.searchByPrice(min, max);
        res.json(results);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/advanced-search', async (req, res) => {
    try {
        // req.query might contain minRam, maxRam, minStorage, maxStorage, minPrice, maxPrice, etc.
        const results = await gsmarena.search.advancedSearch(req.query);
        res.json(results);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Top and Deals
app.get('/api/top', async (req, res) => {
    try {
        const top = await gsmarena.top.get();
        res.json(top);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/deals', async (req, res) => {
    try {
        const deals = await gsmarena.deals.getDeals();
        res.json(deals);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

// Glossary
app.get('/api/glossary', async (req, res) => {
    try {
        const glossary = await gsmarena.glossary.get();
        res.json(glossary);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.get('/api/glossary/:id', async (req, res) => {
    try {
        const term = await gsmarena.glossary.getTerm(req.params.id);
        res.json(term);
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
