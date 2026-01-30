import React from 'react'
import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';


function Products() {
    const [productCount,setProductCount]=useState(0);
    const {categoryid}=useParams();
    useEffect(()=>{
        const fetchCount=async ()=>{
        try{
            const response = await fetch(`http://localhost:3000/noofproductsbycategory/${categoryid}`);
            if(response.ok)
            {
            const json_response=await response.json();
            console.log(json_response);
            setProductCount(json_response.count);
            }
            else{
                throw new Error("Couldnt fetch count of products");
            }
        }
        catch(error)
        {
            console.log(error);
        }    
        }
        fetchCount();
    },[categoryid]);
  return (
    <div className='flex flex-col'>
        <span>{productCount}</span>
        <div>
            
        </div>
    </div>
  )
}

export default Products