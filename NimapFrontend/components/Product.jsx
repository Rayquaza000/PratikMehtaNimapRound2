import React, { useState } from 'react'
import { CiEdit } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";

function Product({productid,image_url, productName, sellingPrice,categoryName,categoryid,refetch,fetchCount}) {

    const [editBoxVisibility,setEditBoxVisibility]=useState(false);
    const [newProductName,setNewProductName]=useState(productName);
    const [newImageURL,setNewImageURL]=useState(image_url);
    const [newSellingPrice,setNewSellingPrice]=useState(sellingPrice);
    async function updateProduct(){
        try{
            const response=await fetch("http://localhost:3000/product/"+productid,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({productName:newProductName,sellingPrice:newSellingPrice,image_url:newImageURL,categoryId:categoryid})})
            if(response.ok)
            {
                const json_response=await response.json();
                console.log(json_response.message);
            }
            else{
                throw new Error(response.error);
            }
            setEditBoxVisibility(false);
            refetch();
        }
        catch(error){
            console.log(error);
        }
    }

    async function handleDeleteFeature(){
        try{
            const response=await fetch("http://localhost:3000/product/"+productid,{method:"DELETE",headers:{'Content-Type':'application/json'}});
            if(response.ok)
            {
                const json_response=await response.json();
                console.log(json_response.message);
                fetchCount();
                refetch();
            }
            else{
                throw new Error(response.error);
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }
    return (
    <div className='flex flex-row w-100 h-40 border rounded-[20px] my-2 overflow-hidden'>
        <img src={image_url} className='h-fit w-60 rounded-bl-[20px] rounded-tl-[20px] self-center overflow-hidden'></img>
        <div className='flex flex-col p-2 w-full'>
            <span className='font-bold bg-amber-100 w-full block'>{productName}</span>
            <span >{categoryName}</span>
            <span >Price: {sellingPrice}/-</span>
        </div>
        <div className='flex flex-col self-end w-fit h-fit justify-end mr-2'>
            <CiEdit className='w-7 h-7' onClick={()=>{setEditBoxVisibility(!editBoxVisibility)}} title="Edit this product"/>
                <MdDeleteForever className='text-red-600 w-7 h-7' onClick={()=>{handleDeleteFeature()}} title="Delete this product"/>
        </div>
        {editBoxVisibility && <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-orange-100 w-120 h-120 rounded-[20px] flex flex-col px-6">
            <IoMdClose className='self-end mt-3 mr-3 w-7 h-7' onClick={()=>{setEditBoxVisibility(false);}}/>
            <span>Product ID: </span>
            <span className='font-bold'>{productid}</span><br></br>
            <span>Category:</span>
            <span className='font-bold'>{categoryName}</span><br></br>
            <span>Product Name:</span>
            <input type='text' value={newProductName} className='w-70 border' onChange={(e)=>{setNewProductName(e.target.value)}}></input><br></br>
            <span>Image URL:</span>
            <input type="text" value={newImageURL} className='w-70 border' onChange={(e)=>{setNewImageURL(e.target.value)}}></input><br></br>
            <span>Selling price:</span>
            <input type='number' value={newSellingPrice} className='w-70 border' onChange={(e)=>{setNewSellingPrice(e.target.value)}}></input><br></br>
            <button onClick={()=>{updateProduct()}} className='font-bold border text-white bg-red-500'>Update</button>
        </div>}
    </div>
  )
}

export default Product