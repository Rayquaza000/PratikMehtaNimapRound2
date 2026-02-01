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
    const [addProductName,setAddProductName]=useState("");
    const [addSellingPrice,setAddSellingPrice]=useState("");
    const [addImageURL,setAddImageURL]=useState("");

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
    useEffect(()=>{
        
        fetchCount();
    },[categoryid]);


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


    useEffect(()=>{
        
        fetchPerPageData();
    },[pageNumber])

    async function handleAddProduct(){
        try{
            const response=await fetch("http://localhost:3000/addnewproducttocategory",{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({productName:addProductName,sellingPrice:addSellingPrice,image_url:addImageURL,categoryId:categoryid})})
            if(response.ok)
            {
                const json_response=await response.json();
                console.log(json_response.message);
                fetchCount();
                fetchPerPageData();
                setAddProductName("");
                setAddSellingPrice("");
                setAddImageURL("");
            }
            else{
                throw new Error(response.error);
            }
        }
        catch(error)
        {
            console.log(error)
        }
    }
  return (
    <div className='flex flex-col items-center'>
        <div className='flex flex-wrap p-3'>
            <span>ProductName: &nbsp;</span>
            <input type="text" className='border' value={addProductName} onChange={(e)=>{setAddProductName(e.target.value)}}></input>
            <span className='ml-3'>SellingPrice: &nbsp;</span>
            <input type='number' className='border' value={addSellingPrice} onChange={(e)=>{setAddSellingPrice(e.target.value)}}></input>
            <span className='ml-3'>ImageURL: &nbsp;</span>
            <input type="text" className='border' value={addImageURL} onChange={(e)=>{setAddImageURL(e.target.value)}}></input>
            <button className='border text-white font-bold bg-blue-600 ml-2 px-2' onClick={()=>{handleAddProduct()}}>Add product</button>
        </div>
        <span className='bg-black text-white text-[20px] px-4 py-2 block w-full'>Total products in this category: {productCount}</span>
        <div className='mt-4 text-[18px]'>
            <span>Page No.:</span>
            {
                pages.map((element,key) => {
                    return(
                        <span key={key} onClick={(e)=>{setPageNumber(element)}} className='hover:underline hover:cursor-pointer active:underline'> {element} </span>
                    )
                })
            }
        </div>
        <div className='flex flex-wrap justify-evenly mt-3'>
            {
                productsPerPageData?.rows?.map((item,key)=>{
                    return(
                        <Product key={key} image_url={item.image_url} productName={item.productName} sellingPrice={item.sellingPrice} categoryName={item.categoryName} productid={item.productId} categoryid={item.categoryId} refetch={fetchPerPageData} fetchCount={fetchCount}/>
                    );
                })
            }
        </div>
    </div>
  )
}

export default Products