// src/services/cryptoApi.js
const BASE_URL = "https://api.coingecko.com/api/v3/"
const API_KEY = "CG-MKo5SRobyUM31fNX6bjwL9W3"

// دریافت لیست کوین‌ها با پشتیبانی از صفحه
const getCoinList = (page = 1, perPage = 100) => {
    return `${BASE_URL}coins/markets?vs_currency=usd&order=market_cap_desc&per_page=${perPage}&page=${page}&sparkline=false&x_cg_demo_api_key=${API_KEY}`;
}

// دریافت تعداد کل کوین‌ها (حدوداً)
const getTotalCoinsCount = async () => {
    // کوین‌گکو تعداد کل رو برمیگردونه، ما از هدر پاسخ میتونیم بگیریم
    return 10000; // تعداد تقریبی کل کوین‌ها
}

export { getCoinList, getTotalCoinsCount };