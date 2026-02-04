//1
const mysql=require("mysql2")
const connection=mysql.createConnection({
     host: "localhost",
     port:3306,
    user: "root",         
    password: "",
    database:"small_store"
})
 function connectionDB() {
   connection.connect((err)=>{if(err){console.log(err)}else{console.log("DB connect Successfuly")}
})
}

const querys=()=>{
//2
connection.query(`ALTER TABLE Products ADD IF NOT EXISTS category VARCHAR(200) NOT NULL`,(err)=>{
    if(err){console.log(err)}
        else{console.log("Category Adedd Successfuly")}})
//3
connection.query(`ALTER TABLE Products DROP category`,(err)=>{
    if(err){console.log(err)}
        else{console.log("Category Removed Successfuly")}})
//4
connection.query(`ALTER TABLE Suppliers MODIFY contact_number VARCHAR(15)`)
//5
connection.query(`ALTER TABLE Products MODIFY pro_name VARCHAR(200) NOT NULL`,(err)=>{
    if(err){console.log(err.message);}})
//6
connection.query(`INSERT INTO Suppliers VALUES(null,"FreshFoods","01001234567")`,(err)=>{
    if(err){console.log(err)}})
connection.query(`INSERT INTO Products VALUES(null,"Milk",15.00,50,1)`,(err)=>{
    if(err){console.log(err)}})
connection.query(`INSERT INTO Products VALUES(null,"Bread",10.00,30,1)`,(err)=>{
    if(err){console.log(err)}}) 
connection.query(`INSERT INTO Products VALUES(null,"EGGS",20.00,40,1)`,(err)=>{
    if(err){console.log(err)}})
connection.query(`INSERT INTO sales VALUES(null,2,"2025-05-20",1)`,(err)=>{
    if(err){console.log(err)}})
//7
connection.query(`UPDATE Products SET price=25.00 WHERE pro_name="Bread"`,(err)=>{
    if(err){console.log(err)}})
//8           
connection.query(`DELETE FROM Products WHERE pro_name="EGGS"`,(err)=>{
    if(err){console.log(err)}
        else{console.log("EGGS Products Deleted Successfuly")}})
//9
connection.query(`SELECT products.pro_name,
       SUM(sales.quantity_sold) AS total_sum
FROM products
JOIN sales
ON products.pro_id = sales.product_id
GROUP BY products.pro_name;
`,(err,result)=>{
    if(err){console.log(err)}
        else{console.log(result)}}) 
//10
 connection.query(`SELECT pro_name,stock_quantity
    FROM products
    ORDER BY stock_quantity DESC
    LIMIT 1`,(err,result)=>{
    if(err){console.log(err)}
        else{console.log(result)}})            
//11
connection.query(`SELECT *
FROM suppliers
WHERE sup_name LIKE 'F%'`,(err,result)=>{
    if(err){console.log(err)}
        else{console.log(result)}})
//12
 connection.query(`SELECT sales.sales_id,products.pro_name,sales.sale_date
    FROM products JOIN sales 
    ON products.pro_id = sales.product_id`,(err,result)=>{
    if(err){console.log(err)}
        else{console.log(result)}})
//13
 connection.query(`SELECT p.*
FROM Products p
JOIN Sales s ON p.pro_id = s.product_id
WHERE s.sales_id IS NULL;`,(err,result)=>{
    if(err){console.log(err)}
        else{console.log(result)}})
//14
  connection.query(`CREATE USER IF NOT EXISTS "store_manager"@"localhost"`,(err)=>{
    if(err){console.log(err)}
        else{console.log("User store_manager Created Successfuly");
        }})     
connection.query(`GRANT SELECT, INSERT, UPDATE
ON small_store.*
TO 'store_manager'@'localhost'`,(err)=>{
    if(err){console.log(err)}
        else{console.log("User Has Permissions GRANT On All Tables");
        }}) 
//15
connection.query(`REVOKE UPDATE ON small_store.*
    FROM "store_manager"@"localhost";`,(err)=>{
    if(err){console.log(err)}
        else{console.log("User REVOKE Permissions UPDATE FROM All Tables");
        }})    
//16
connection.query(`GRANT DELETE
ON small_store.sales
TO 'store_manager'@'localhost'`,(err)=>{
    if(err){console.log(err)}
        else{console.log("User Has NEW Permissions GRANT(DELETE) On sales Tables");
        }})              
}
module.exports={connectionDB,querys}