function TableCoin({coins}) {
  console.log(coins)
  return (
    <div>TableCoin</div>
  )
}

export default TableCoin










// function TableCoin({ coins }) {
//   // استخراج لیست بازارها از پاسخ
//   const markets = Object.keys(coins).filter(key => key !== 'status');
  
//   return (
//       <div>
//           <h2>لیست بازارهای نوبیتکس</h2>
//           <table border="1">
//               <thead>
//                   <tr>
//                       <th>بازار</th>
//                       <th>آخرین قیمت</th>
//                       <th>تعداد خرید</th>
//                       <th>تعداد فروش</th>
//                   </tr>
//               </thead>
//               <tbody>
//                   {markets.map(market => (
//                       <tr key={market}>
//                           <td>{market}</td>
//                           <td>{coins[market]?.lastTradePrice?.toLocaleString() || '-'}</td>
//                           <td>{coins[market]?.bids?.length || 0}</td>
//                           <td>{coins[market]?.asks?.length || 0}</td>
//                       </tr>
//                   ))}
//               </tbody>
//           </table>
//       </div>
//   );
// }

// export default TableCoin;