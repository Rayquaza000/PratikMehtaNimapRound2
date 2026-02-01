import React, { useEffect, useState } from 'react'
import Category from './Category';



function Categories() {
    const [categories,setCategories]=useState(null);
    const [newCategory,setNewCategory]=useState("");
    const fetchCategories=async ()=>{
            try{
                const response=await fetch("http://localhost:3000/categories");
                if(response.ok){
                const json_response=await response.json();
                console.log(json_response);
                setCategories(json_response);
            }
            else{
                throw new Error("Response is not ok");
            }
            }
            catch(error)
            {
                console.log(error)
            }
        }
    useEffect(()=>{
        
        fetchCategories();
    },[]);

    async function handleNewCategory(){
        try{
            const response=await fetch("http://localhost:3000/categories/"+newCategory,{method:"POST",headers:{'Content-Type':'application/json'}});
            if(response.ok)
            {
                const json_response=await response.json();
                console.log(json_response.message);
                fetchCategories();
            }
            else{
                throw new Error(response.error);
            }
        }catch(error){
            console.log(error);
        }
    }

  return (
    <div>
        <div className='py-4 px-4'>
            <span className='font-bold'>Add New Category: </span>
            <input type='text' className='border' value={newCategory} onChange={(e)=>{setNewCategory(e.target.value)}}></input>
            <button className='mx-4 border text-white bg-green-700 px-3 py-2' onClick={()=>{handleNewCategory()}}>Add Category</button>
        </div>
        <h2 className='text-2xl font-bold bg-black text-white px-4 py-2'>Categories:</h2>
        
        <div className='flex flex-col w-full h-fit px-3'>{
            categories?.map((item,index)=>{
                return(
                    <Category key={index} categoryid={item.categoryId} categoryName={item.categoryName} fetchCategories={fetchCategories}/>
                )
            })
        }
        </div>
    </div>
  )
}

export default Categories