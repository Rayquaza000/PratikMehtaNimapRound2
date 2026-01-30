import React, { useEffect, useState } from 'react'
import Category from './Category';


function Categories() {
    const [categories,setCategories]=useState(null);
    useEffect(()=>{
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
        fetchCategories();
    },[]);
  return (
    <div>
        <h2 className='text-2xl font-bold bg-black text-white px-4 py-2'>Categories:</h2>
        
        <div className='flex flex-col w-full h-fit px-3'>{
            categories?.map((item,index)=>{
                return(
                    <Category categoryid={item.categoryId} categoryName={item.categoryName}/>
                )
            })
        }
        </div>
    </div>
  )
}

export default Categories