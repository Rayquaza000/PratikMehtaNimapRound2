import React, { useState } from 'react'
import { CiEdit } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";


function Product({image_url, productName, sellingPrice,categoryName}) {

    const [editBoxVisibility,setEditBoxVisibility]=useState(false);
  return (
    <div className='flex flex-row w-100 h-40 border rounded-[20px] my-2'>
        <img src={image_url} className='h-fit w-60 rounded-bl-[20px] rounded-tl-[20px] self-center overflow-hidden'></img>
        <div className='flex flex-col p-2 w-full'>
            <span className='font-bold bg-amber-100 w-full block'>{productName}</span>
            <span >{categoryName}</span>
            <span >Price: {sellingPrice}/-</span>
        </div>
        <CiEdit className='w-15 h-15 self-end mr-2' onClick={()=>{setEditBoxVisibility(!editBoxVisibility)}}/>
        {editBoxVisibility && <div className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-orange-100 w-120 h-120 rounded-[20px] flex flex-col">
            <IoMdClose className='self-end mt-3 mr-3 w-7 h-7' onClick={()=>{setEditBoxVisibility(false);}}/>
            
        </div>}
    </div>
  )
}

export default Product