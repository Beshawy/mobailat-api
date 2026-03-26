const cheerio = require('cheerio');
const { getDataFromUrl } = require('./utils');

const search = async (searchValue) => {
    const html = await getDataFromUrl(`/results.php3?sQuickSearch=yes&sName=${searchValue}`);

    const $ = cheerio.load(html);
    const json = [];

    const devices = $('.makers').find('li');
    devices.each((i, el) => {
        const imgBlock = $(el).find('img');
        json.push({
            id: $(el).find('a').attr('href').replace('.php', ''),
            name: $(el).find('span').html().split('<br>')
                .join(' '),
            img: imgBlock.attr('src'),
            description: imgBlock.attr('title'),
        });
    });

    return json;
};

const searchByPrice = async (min = 0, max = 0) => {
    let url = '/results.php3?';
    if (min && min > 0) url += `nPriceMin=${min}`;
    if (max && max > 0) {
        if (min && min > 0) url += '&';
        url += `nPriceMax=${max}`;
    }

    const html = await getDataFromUrl(url);

    const $ = cheerio.load(html);
    const json = [];

    const devices = $('.makers').find('li');
    devices.each((i, el) => {
        const imgBlock = $(el).find('img');
        json.push({
            id: $(el).find('a').attr('href').replace('.php', ''),
            name: $(el).find('span').html().split('<br>')
                .join(' '),
            img: imgBlock.attr('src'),
            description: imgBlock.attr('title'),
        });
    });

    return json;
};

const advancedSearch = async (filters = {}) => {
    let url = '/results.php3?sQuickSearch=yes';
    
    // Map human-readable filter keys to GSMArena's URL parameters
    if (filters.name) url += `&sName=${filters.name}`;
    if (filters.minPrice) url += `&nPriceMin=${filters.minPrice}`;
    if (filters.maxPrice) url += `&nPriceMax=${filters.maxPrice}`;
    // RAM is usually specified in MB (e.g., 4000 for 4GB)
    if (filters.minRam) url += `&nRamMin=${filters.minRam}`;
    if (filters.maxRam) url += `&nRamMax=${filters.maxRam}`;
    // Internal Memory (Storage) is also in MB (e.g., 64000 for 64GB)
    if (filters.minStorage) url += `&nIntMemMin=${filters.minStorage}`;
    if (filters.maxStorage) url += `&nIntMemMax=${filters.maxStorage}`;
    if (filters.minBattery) url += `&nBatCapacityMin=${filters.minBattery}`;
    if (filters.maxBattery) url += `&nBatCapacityMax=${filters.maxBattery}`;

    const html = await getDataFromUrl(url);

    const $ = cheerio.load(html);
    const json = [];

    const devices = $('.makers').find('li');
    devices.each((i, el) => {
        const imgBlock = $(el).find('img');
        json.push({
            id: $(el).find('a').attr('href').replace('.php', ''),
            name: $(el).find('span').html().split('<br>').join(' '),
            img: imgBlock.attr('src'),
            description: imgBlock.attr('title'),
        });
    });

    return json;
};

module.exports = {
    search,
    searchByPrice,
    advancedSearch,
};
