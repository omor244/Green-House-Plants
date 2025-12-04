
import axios from 'axios';
import  { useEffect, useState } from 'react';

const useHooks = () => {
    const [data, setdata]= useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => {
        axios('/Plant.json')
            .then(res => setdata(res.data))
            .finally(() => setloading(false))
        }, [])
    
    
        return {data, loading}
};

export default useHooks;