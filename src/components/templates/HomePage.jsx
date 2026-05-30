//Imported React
import { useState , useEffect} from 'react';

//Impoted Components
import TableCoin from '../modules/TableCoin';

//Impodet API
import { getCoinList } from '../../services/cryptoApi';
import js from '@eslint/js';

function HomePage() {

    const [coins , setCoins] = useState([])

    // fetch(getCoinList())
    // .then(res=>res.json())
    // .then(json=>setCoins(json))
    // .catch(err=>console.log("Error" , err))
    useEffect(()=>{
      const getData = async ()=>{
        const res = await fetch(getCoinList());
        const json = await res.json();
        setCoins(json)
      }
      getData()
    },[])


  return (
    <div><TableCoin coins={coins}/></div>
  )
}

export default HomePage