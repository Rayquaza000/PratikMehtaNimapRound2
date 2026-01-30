import React from 'react'
import { useNavigate } from 'react-router-dom';

function Category({categoryid,categoryName}) {
    const navigate=useNavigate();
    function openThisCategory(){
        navigate(`/products/${categoryid}`);
    }
  return (
    <div className='flex flex-row w-full h-50 border border-solid-black rounded-[10px] my-3 items-end p-3 text-4xl font-bold bg-amber-500' onClick={()=>{openThisCategory();}}>
        <span>{categoryName}</span>
    </div>
  )
}

export default Category