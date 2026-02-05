import handleDatabase from "./db.js";
import express from "express";
import cors from "cors";

const app=express();
const PORT=3000;

app.use(cors());
app.use(express.json());
let db;
const run = async () => {
    db=await handleDatabase();
    const [rows] = await db.query("SELECT * FROM products");
    console.log(rows);
};

run();

app.get("/noofproductsbycategory/:catid",async(req,res)=>{
    const [count]=await db.query("SELECT COUNT(*) FROM products where categoryId= "+req.params.catid);
    console.log(count[0]["COUNT(*)"]);
    if(count)
    {
        res.json({"count":count[0]["COUNT(*)"]});
    }
    else{
        res.json({"error":"Could not retrieve no of products"}); 
    }
});

app.get("/productsbycategory/:catid",async(req,res)=>{
    const [rows]=await db.query("SELECT p.productId,p.productName,p.sellingPrice,p.image_url,c.categoryName,c.categoryId FROM products p JOIN categories c ON p.categoryId=c.categoryId WHERE p.categoryId= "+req.params.catid+" LIMIT "+req.query.pageSize+" OFFSET "+(req.query.pageNumber-1)*req.query.pageSize+";");
    if(rows)
    {
        res.json({rows:rows})
    }
    else{
        res.json({"error":"Could not retrieve records"})
    }
    });

app.post("/addnewproducttocategory",async (req,res)=>{
    const {productName,sellingPrice,image_url,categoryId}=req.body;
    const newproduct=await db.query(`INSERT INTO products (productName,sellingPrice,image_url,categoryId) VALUES('${productName}',${sellingPrice},'${image_url}',${categoryId})`);
    if(newproduct)
    {
        res.json({"message":"new product entered into database"})
    }
    else{
        res.json({"error":"could not enter new product to database"});
    }
});

app.put("/product/:id",async(req,res)=>{
    const {productName,sellingPrice,image_url,categoryId}=req.body;
    const [updaterecord]=await db.query(`UPDATE products SET productName='${productName}',sellingPrice=${sellingPrice},image_url='${image_url}',categoryId=${categoryId} WHERE productId=${req.params.id}`);
    if(updaterecord)
    {
        res.json({"message":"product details updated"});
    }
    else{
        res.json({"error":"product details not updated"});
    }
});

app.delete("/product/:id",async(req,res)=>{
    const [deleterecord]=await db.query(`DELETE FROM products WHERE productId=${req.params.id}`);
    if(deleterecord)
    {
        res.json({"message":"Record deleted successfully"});
    }
    else{
        res.json({"error":"Record couldnt be deleted"})
    }
});

app.get("/categories",async(req,res)=>{
    const [rows]=await db.query(`SELECT * FROM categories`);
    if(rows)
    {
        res.json(rows);
    }
    else{
        res.json({"error":"Could not retrieve categories"})
    }
});

app.post("/categories/:name",async(req,res)=>{
    const insertnewcategory=await db.query(`INSERT INTO categories(categoryName) VALUES('${req.params.name}')`);
    if(insertnewcategory)
    {
        res.json({"message":"New category added"});
    }
    else{
        res.json({"error":"New category could not be added"});
    }
});

app.put("/category/:id",async(req,res)=>{
    const {categoryName}=req.body;
    const affected=await db.query(`UPDATE categories SET categoryName='${categoryName}' WHERE categoryId=${req.params.id}`);
    if(affected)
    {
        res.json({"message":"Category updated"});

    }
    else{
        res.json({"error":"Category could not be updated"});
    }
});

app.delete("/category/:id",async(req,res)=>{
    const affected=await db.query(`DELETE FROM categories WHERE categoryId=${req.params.id}`);
    if(affected){
        res.json({"message":"Category deleted"});
    }
    else{
        res.json({"error":"Category could not be deleted"});
    }
});

app.listen(PORT,()=>{
    console.log(`Server up and running on  https://localhost:${PORT}`);
});