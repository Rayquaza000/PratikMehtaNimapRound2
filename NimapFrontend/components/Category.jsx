import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { CiEdit } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { MdDeleteForever } from "react-icons/md";

function Category({categoryid,categoryName,fetchCategories}) {
    const navigate=useNavigate();
    const [editCategory,setEditCategory]=useState("");
    const [editBoxVisibility,setEditBoxVisibility]=useState(false);
    function openThisCategory(){
        navigate(`/products/${categoryid}`);
    }
    async function updateCategory(){
        try{
            console.log(editCategory);
            const response=await fetch("http://localhost:3000/category/"+categoryid, {method:"PUT" ,headers:{'Content-Type':'application/json'},body:JSON.stringify({categoryName:editCategory})});
            if(response.ok)
            {
                const json_response=await response.json();
                console.log(json_response.message);
                fetchCategories();
                setEditBoxVisibility(false);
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
    async function handleDeleteFeature()
    {
        try{
            const response=await fetch("http://localhost:3000/category/"+categoryid,{method:"DELETE",headers:{'Content-Type':"application/json"}});
            if(response.ok)
            {
                const json_response=response.json();
                console.log(json_response.message);
                fetchCategories();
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
    <div className='flex flex-row w-full h-50 border border-solid-black rounded-[10px] my-3 items-end p-3 text-4xl font-bold bg-amber-400' onClick={()=>{openThisCategory();}}>
        <span>{categoryName}</span>
        <div className='flex flex-col self-end w-fit h-fit justify-end mr-2'>
                <CiEdit className='w-7 h-7' onClick={(e)=>{setEditBoxVisibility(!editBoxVisibility);e.stopPropagation();}} title="Edit this category"/>
                <MdDeleteForever className='text-red-600 w-7 h-7' onClick={(e)=>{handleDeleteFeature();e.stopPropagation();}} title="Delete this category"/>
        </div>
        {editBoxVisibility && <div className="fixed top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] bg-orange-100 w-120 h-120 rounded-[20px] flex flex-col px-6" onClick={(e)=>{e.stopPropagation();}}>
                    <IoMdClose className='self-end mt-3 mr-3 w-7 h-7' onClick={(e)=>{setEditBoxVisibility(false);e.stopPropagation();}}/>
                    <span>Category ID: </span>
                    <span className='font-bold'>{categoryid}</span><br></br>
                    <span>Category:</span>
                    <input type='text' value={editCategory} className='w-70 border' onChange={(e)=>{setEditCategory(e.target.value)}} onClick={(e)=>{e.stopPropagation();}}></input><br></br>
                    <button onClick={(e)=>{updateCategory();e.stopPropagation();}} className='font-bold border text-white bg-red-500'>Update</button>
                </div>}
    </div>
  )
}

export default Category