const gsmarena = require('./index');

async function testAdvanced() {
    try {
        console.log('جاري البحث المتقدم...');
        console.log('شروط البحث: الرام من 8 جيجابايت لتطالع، والمساحة 256 جيجابايت...');
        
        // 8GB RAM = 8000 MB
        // 256GB Storage = 256000 MB
        const results = await gsmarena.search.advancedSearch({
            minRam: 8000,
            minStorage: 256000
        });
        
        console.log(`✅ تم العثور على ${results.length} موبايل مطابقين للشروط.`);
        if (results.length > 0) {
            console.log('أول نتيجة طلعت معانا:');
            console.log(results[0]);
        }
    } catch (error) {
        console.error('❌ حصل مشكلة:', error);
    }
}

testAdvanced();
