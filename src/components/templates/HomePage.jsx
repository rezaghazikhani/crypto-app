// src/components/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import TableCoin from '../modules/TableCoin';
import Loading from '../modules/Loading';
import { getCoinList } from '../../services/cryptoApi';

function HomePage() {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getData = async () => {
            setLoading(true);
            try {
                const res = await fetch(getCoinList(1, 100));
                const json = await res.json();
                setCoins(json);
            } catch (err) {
                console.log("Error", err);
            } finally {
                // تاخیر برای نمایش لودینگ خفن
                setTimeout(() => setLoading(false), 1500);
            }
        };
        getData();
    }, []);

    if (loading) {
        return (
            <Loading 
                type="crypto"  // spinner, pulse, skeleton, wave, crypto, progress
                fullScreen={true}
                message="در حال آماده‌سازی داشبورد"
                subMessage="در حال دریافت اطلاعات از بلاکچین..."
            />
        );
    }

    return <TableCoin coins={coins} />;
}

export default HomePage;