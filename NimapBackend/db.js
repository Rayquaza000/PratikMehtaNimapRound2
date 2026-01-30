import mysql from "mysql2/promise";
import dotenv from "dotenv";
let connection;
async function handleDatabase(){
dotenv.config();

connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
  });


async function databaseExists() {
  const [rows] = await connection.query(
    `SELECT SCHEMA_NAME FROM INFORMATION_SCHEMA.SCHEMATA WHERE SCHEMA_NAME = ?`,
    [process.env.DB_NAME]
  );
  return rows.length > 0;
}
const dbexists=await databaseExists();
if(dbexists)
{
    const statement="use "+process.env.DB_NAME;
    async function usedatabase(){
    await connection.query(statement);
    console.log("using database "+process.env.DB_NAME);      
    }
    usedatabase();
}
else{
    const statement="CREATE DATABASE "+process.env.DB_NAME;
    await connection.query(statement);
    await connection.query("use "+process.env.DB_NAME);
    await connection.query(`CREATE TABLE categories (
        categoryId INT AUTO_INCREMENT PRIMARY KEY,
        categoryName VARCHAR(255) UNIQUE
        )`);
    await connection.query("ALTER TABLE categories AUTO_INCREMENT = 11;");
    await connection.query(`INSERT INTO categories(categoryName) VALUES("Laptops"),("Mobiles"),("Televisions"),("Smartwatches"),("Clothing"),("Groceries"),("Travelling_Bags"),("Furniture")`);
    await connection.query(`CREATE TABLE products (
        productId INT AUTO_INCREMENT PRIMARY KEY,
        productName VARCHAR(255) UNIQUE,
        sellingPrice INT,
        image_url VARCHAR(255),
        categoryId INT,
        CONSTRAINT fk_products_category
        FOREIGN KEY(categoryId)
        REFERENCES categories(categoryId)
        ON DELETE SET NULL
        ON UPDATE CASCADE)`);
    await connection.query("ALTER TABLE products AUTO_INCREMENT = 1001;");
    await connection.query(`INSERT INTO products(productName,sellingPrice,image_url,categoryId) VALUES
        ('Dell 15 Intel Core i3',53990,'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSWL7FUWeJbMI4L-HjDwAOnDj7XYt9jLfvhqgdVwh-X-IWSq69kNw1aE-NDXJA6F1sfbszlokurDHHvm1nMYGnvgoGDmlRTQsbKGtLNbzPYR4Cw4KeOyps3I0M',11),
        ('Dell 15 Intel Core i5',55990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Dell 15 Intel Core i7',57990,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR7wL356KOqe3oF3pPIi--lfvWQIR_oalv2V3yEpiYb770hbM9slB9vYFdnJVbZ4viRLZZxkPgwPcOzB4bkjs5ZZNL89CWB',11),
        ('Lenovo Yoga Intel Core i3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Lenovo Yoga Intel Core i5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Lenovo Yoga Intel Core i7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Dell Alienware Intel Core i3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Dell Alienware Intel Core i5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Dell Alienware Intel Core i7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP 17 Intel Core i3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP 17 Intel Core i5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP 17 Intel Core i7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP Pavilion i3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP Pavilion i5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP Pavilion i7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Acer Aspire i3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Acer Aspire i5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Acer Aspire i7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Acer Aspire i9',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP AMD Ryzen 3',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP AMD Ryzen 5',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP AMD Ryzen 7',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('HP AMD Ryzen 9',53990,'https://m.media-amazon.com/images/I/712WiT-wexL._SX679_.jpg',11),
        ('Apple iPhone 11',59000,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTQvxyBVTM-SQ-eb7jPSwa3rTG_6SRfZfXQBDwHeq1NDjAr8UM',12),
        ('Apple iPhone 15',89000,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTQvxyBVTM-SQ-eb7jPSwa3rTG_6SRfZfXQBDwHeq1NDjAr8UM',12),
        ('Apple iPhone 16',129000,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTQvxyBVTM-SQ-eb7jPSwa3rTG_6SRfZfXQBDwHeq1NDjAr8UM',12)`)
        console.log("New database created and data inserted");
        }
        return connection;
    }
    export default handleDatabase;