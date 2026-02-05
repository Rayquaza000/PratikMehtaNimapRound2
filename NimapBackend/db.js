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
    await connection.query(`INSERT INTO categories(categoryName) VALUES("Laptops"),("Mobiles"),("Televisions"),("Smartwatches"),("Clothing"),("Groceries"),("Travelling_Bags"),("Furniture"),("Bikes"),("Toys")`);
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
        ('Apple iPhone 16',129000,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTQvxyBVTM-SQ-eb7jPSwa3rTG_6SRfZfXQBDwHeq1NDjAr8UM',12),
        ('Honda Activa',129000,'https://financialexpresswpcontent.s3.amazonaws.com/uploads/2020/01/honda-activa-6g-vs-tvs-jupiter-bsvi-scooter.jpg',19),
        ('Honda Activa i',129000,'https://financialexpresswpcontent.s3.amazonaws.com/uploads/2020/01/honda-activa-6g-vs-tvs-jupiter-bsvi-scooter.jpg',19),
        ('TVS Scooty',80000,'https://financialexpresswpcontent.s3.amazonaws.com/uploads/2020/01/honda-activa-6g-vs-tvs-jupiter-bsvi-scooter.jpg',19),
        ('TVS Wego',100000,'https://financialexpresswpcontent.s3.amazonaws.com/uploads/2020/01/honda-activa-6g-vs-tvs-jupiter-bsvi-scooter.jpg',19),
        ('TVS Jupiter',150000,'https://financialexpresswpcontent.s3.amazonaws.com/uploads/2020/01/honda-activa-6g-vs-tvs-jupiter-bsvi-scooter.jpg',19),
        ('Ather',111000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJT2MSTun0xk8t6bb75IHHfc69KDflocgL9B8-SDv1hjUrtngI5TlA7LevC8SxMndmc3cARFH8Qmf8stk8Yr3lEPK72DlV69NAG-G-bJI&s=10',19),
        ('Ola S1 Pro',121000,'https://m.media-amazon.com/images/I/51PR+oJRg5L._AC_UF1000,1000_QL80_.jpg',19),
        ('Ola S1 X',131000,'https://imgd.aeplcdn.com/664x374/n/cw/ec/1/versions/ola-s1-x-gen-3-2-kwh1738318463289.jpg?q=80',19),
        ('fascino',100000,'https://www.yamaha-motor-india.com/theme/v4/images/webp_images/fascino_all/fascino125fi-new/color/Disc/metallic_light_green.webp',19),
        ('HSV6 Aprilia',90000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR09tSywWYGwIE19c6Ihs7uiqWF0i10Y99Fkw&s',19),
        ('Bajaj Chetak',95000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGRg6LzxHg1B26X_IM46Gwi_YPglFtFa7kJA&s',19),
        ('Honda Dio',70000,'https://imgd.aeplcdn.com/664x374/n/fx0ebgb_1837950.jpg?q=80',19),
        ('KTM',90000,'https://imgd.aeplcdn.com/272x153/n/cw/ec/129743/duke-200-right-side-view-6.png?isig=0&q=80',19),
        ('Samsung TV',40000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxYQnsZdxNqE8dALY1EwHXSh-WCpxSUelU8Q&s',13),
        ('Sansui TV',30000,'https://m.media-amazon.com/images/I/719WthOLZPL._AC_UF1000,1000_QL80_.jpg',13),
        ('Oneplus TV',70000,'https://rukminim2.flixcart.com/image/480/640/kqb8pzk0/television/m/8/w/32ha0a00-oneplus-original-imag4cveevjqzzqh.jpeg?q=90',13),
        ('Apple watch',80000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLTr-IuaF4MNIg0m9RmeTM6LrX-FcvS3vBvw&s',14),
        ('Samsung watch',99000,'https://img-prd-pim.poorvika.com/product/samsung-galaxy-watch-ultra-lte-titanium-gray-47-mm-sm-l705fdaains-left-view.png',14),
        ('fitbit',10000,'https://m.media-amazon.com/images/I/61Bz2X5a52L._AC_UF1000,1000_QL80_.jpg',14),
        ('fastrack',30000,'https://m.media-amazon.com/images/I/617eGDTJz4L._AC_UF1000,1000_QL80_.jpg',14),
        ('orange tshirt',1200,'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRpnwZIjhF9NDwUotoobU2yZJXJK_G-MJ28L8FiXDHr_I-q5xN5B4jMf5xw8UVcPyJBFoIarsJW54cvZAQIcopeoRCwJBfN',15),
        ('red tshirt',1200,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTs62I0vWGbr-uRsBllzioOy7xwTRInzIYehXnn22f-yX_IYiRLa21gAqzPBPZmssGSCzy1m5kfb8f6DKMD80G8YPk76WAkB44l7P7bdcZ_7jKVPJMunOkl',15),
        ('black tshirt',1200,'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQnNIXxFdQASj3PzeEpllAZ_qmTbdJTi5xwLpFgRXmPESQYF7bKRYYd2dwe709wi3nmsufAQ5XueB5SDlKWwnKnApy0ysngVkMDKDU7V7uTh056hcIXyoBJyQ',15),
        ('blue tshirt',1200,'https://m.media-amazon.com/images/I/71+k2hLBURL.jpg',15),
        ('white shirt',1200,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSethaVsJOh8LyyFNIRrDeX18kAKbQkEmlwzR4-BUXL_lS4I43bkaReTOO-PnAywM0UDNZgSVXkYWm63INlYw8RoNOXdSv7LLpNEy864l2tq8XT5CGyR58o',15),
        ('black jeans',1500,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTWVqzzPVwYmmzVCNtCwCfiprMlkwOZwkN2-Woe9-_6oDFu86V2-NicyUQaczk-bIW4cOf-pnpCj5qrUzIMGXkbdsTWadvKZdYGfhALQ2vqcu3NOPg6uVWFFQ',15),
        ('tomato',100,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRO4vsPrfxuB12ZgqW0leeK3HZ3WLOmn6oqg-29t1Ugjb_ynqi7dSTNEMyA26YnIfO5HQL26FPXtjdnNOd0nMyv78SashXT',16),
        ('potato',120,'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSwrWVWciJr146mZ_rRGWTWrPDm24ZvRGDBQEmBt-bqGiMtDake076FVrloeukt72UElWpqVvwVoIZz0CQ33KARce0J8c4s',16),
        ('onion',110,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQHMYoe9k5acLGhu7jnhoXtrOeKGWESJ-QdG13vr55OTdyy0M0hP-JP4LekBpwLyNI8w60ZPjVUHtNEApgwgEAcMIrKB2_kIw',16),
        ('kurkure',20,'https://m.media-amazon.com/images/I/71LyKlizpuL._AC_UF894,1000_QL80_.jpg',16),
        ('lays',20,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTiaYXruuljXJLAMRCkHTZkNSkUJL-gbt1c29rwiMcidtrTjI-ir-ZfKMK_tUIaL7Z-s1-7SyTwzWWoIdSp7GTTmwRNQp9BFw',16),
        ('milk',37,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTveEA4VjavqR2y9_zlkK_H9aF9AjHIhhhdkT9efkpo2P64m-JWImNQyTaS0gIvOgVggFMF5bK_HwFn9LkLSLYC0wejOYOWYf1RO_p0nPgzcMH_YIFZz7Lx',16),
        ('parle-g',30,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTveEA4VjavqR2y9_zlkK_H9aF9AjHIhhhdkT9efkpo2P64m-JWImNQyTaS0gIvOgVggFMF5bK_HwFn9LkLSLYC0wejOYOWYf1RO_p0nPgzcMH_YIFZz7Lx',16),
        ('american tourister',3000,'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRQEigXZHaKrGTDXCo5n78T1hacAgOZqvsS-Z1_rDTsGrFtvW9hKDNv3aoxAE_lxXv_Nu2_sNAWg5m3oLC8r3IsegBew2q5NWMgNGJuMDYJkRhfrDjaWs-Qvjs',17),
        ('skybags',2000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbbXDn2UKAufQCBwcjnif8wYAVwjbrd7lvszFnTJhsghgcH1i_rVGMwV8i6ItLxJcPwVDiNXR2Snk7tfESqPfmuIcDMB_6SKXSs9hCbqw&s=10',17),
        ('polo',2000,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSrbA6qqGOEKzC_1xd6IpxNfppHfV8fgEH3Lz7lJ65VdyN9QrOsbghXR1YzprC9HlVtTLTDwYLhkHSGp3G5UlA8b7YwDsL_upG7Dc-_aoRaICLZXhswgUTN_Bw',17),
        ('MOKOBARA',1000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVej6Suqcld4dyh5hVmUw37yF8m4MOInyDMNWbpGbKHaiSV6MlVU3XRx0khvn1Xs0ZXxR1QCKlnj6bUkfIDSLrQT8-s7Q52vN6l2OBUg&s=10',17),
        ('Samsonite',1000,'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQgVUYg_hyS-YsIJ-2iHQMpFLhwuDMk1wo7YIhf5P9UwcAetiAcFFGcaYmsSUjDISAZSXQE6EiTJQcVLPJbT3Ga91VacKDode50h7tUIXvXEtFA_y3xZFxc8ao',17),
        ('Bed',10000,'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRMSm6c4uUiKzOMyfFQM84IVa73gON_Qh-WI4-chQz8NOpi_Yz9O04pv_s_Y46CLvRR2tu1uzP-62biLIupampOe3YZhRnyj3PDHbfDKEc',18),
        ('Table',5000,'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSxmBgIJzC5kR1S7dkAqTRdHLjyE98OKkcLedpZL59u8MyQRns0_C5Ezz8kmpQXSIAh2Z08ZhLmp7_usCNMb3XPQ0EAs0V7WDB-hFuOx7yl',18),
        ('Business game',3000,'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpJt3B7jvMsWtPrExU-yv54uaq5Hm9qZ-zIA&s',20),
        ('Monopoly game',3000,'https://m.media-amazon.com/images/I/51Y3b5-jrXL._SY300_SX300_QL70_FMwebp_.jpg',20)`)
        console.log("New database created and data inserted");
        }
        return connection;
    }
    export default handleDatabase;