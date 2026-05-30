// src/components/pages/HomePage.jsx
import { useState, useEffect } from 'react';
import TableCoin from '../modules/TableCoin';
import { getCoinList } from '../../services/cryptoApi';

function HomePage() {
    const [coins, setCoins] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const itemsPerPage = 20;

    useEffect(() => {
        const getData = async () => {
            setLoading(true);
            try {
                // هر بار بر اساس صفحه فعلی، 100 تا کوین میگیریم
                const res = await fetch(getCoinList(currentPage, 100));
                const json = await res.json();
                setCoins(json);
                
                // تخمین تعداد کل صفحات (حدوداً 500 صفحه با 100 کوین در هر صفحه)
                setTotalPages(500);
            } catch (err) {
                console.log("Error", err);
            } finally {
                setLoading(false);
            }
        };
        getData();
    }, [currentPage]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">در حال بارگذاری...</p>
                </div>
            </div>
        );
    }

    return (
        <TableCoin 
            coins={coins} 
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
        />
    );
}

export default HomePage;