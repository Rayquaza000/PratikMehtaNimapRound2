import React from 'react'
import { useEffect,useState } from 'react';
import { useParams } from 'react-router-dom';
import Product from './Product';


function Products() {
    const [productCount,setProductCount]=useState(0);
    const {categoryid}=useParams();
    const [productsPerPageData,setProductsPerPageData]=useState(null);
    const [pages,setPages]=useState([0]);
    const [pageNumber,setPageNumber]=useState(1);
    useEffect(()=>{
        const fetchCount=async ()=>{
        try{
            const response = await fetch(`http://localhost:3000/noofproductsbycategory/${categoryid}`);
            if(response.ok)
            {
            const json_response=await response.json();
            console.log(json_response);
            setProductCount(json_response.count);
            let noofpages=json_response.count/10;
            if(json_response.count%10>0)
            {
                noofpages++;
            }
            let individualPage=[];
            for(let i=1;i<=noofpages;i++)
            {
                individualPage.push(i);
            }
            setPages(individualPage);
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

    useEffect(()=>{
        const fetchPerPageData=async()=>{
            try{
                const response=await fetch("http://localhost:3000/productsbycategory/"+categoryid+"?pageSize=10&pageNumber="+pageNumber);
                if (response.ok)
                {
                    const json_response=await response.json();
                    setProductsPerPageData(json_response);
                    console.log(json_response);
                }
            }
            catch(error){
                console.log(error)
            }
        }
        fetchPerPageData();
    },[pageNumber])

  return (
    <div className='flex flex-col items-center'>
        <span className='bg-black text-white text-[20px] px-4 py-2 block w-full'>Total products in this category: {productCount}</span>
        <div className='mt-4 text-[18px]'>
            <span>Page No.:</span>
            {
                pages.map((element,key) => {
                    return(
                        <span key={key} onClick={()=>{setPageNumber(element)}} className='hover:underline hover:cursor-pointer'> {element} </span>
                    )
                })
            }
        </div>
        <div className='flex flex-wrap justify-evenly mt-3'>
            {
                productsPerPageData?.rows?.map((item,key)=>{
                    return(
                        <Product key={key} image_url={item.image_url} productName={item.productName} sellingPrice={item.sellingPrice} categoryName={item.categoryName}/>
                    );
                })
            }
        </div>
    </div>
  )
}

export default Products