const express=require("express")
const app = express()
const mysql=require("mysql2")
const connection=mysql.createConnection({
     host: "localhost",
     port:3306,
    user: "root",         
    password: "",       
    // database: "small_store"
})
connection.connect((err)=>{
if(err){
    console.log(err);
}
else{
    console.log("MYSQL connection successfuly");   
}
})
let query ="CREATE DATABASE IF NOT EXISTS small_store"
connection.execute(query,(err)=>{
    if (err){console.log(err);
    }
    else{
        console.log("DB Created Successfuly");
        
    }
})
connection.query(`USE small_store `)

let query2=`CREATE TABLE IF NOT EXISTS Suppliers (
sup_id INT(11) AUTO_INCREMENT PRIMARY KEY,
sup_name VARCHAR(200) NOT NULL,
contact_number VARCHAR(200))`
connection.execute(query2,(err)=>{if(err){console.log(err);
}else{console.log("Table Suppliers Created Successfuly");
}})
let query3=`CREATE TABLE IF NOT EXISTS Products(
    pro_id INT(11) AUTO_INCREMENT PRIMARY KEY,
    pro_name VARCHAR(200) NOT NULL,
    price FLOAT(10.2),
    stock_quantity INT(11),
    supplier_id INT(11),
    FOREIGN KEY (supplier_id) REFERENCES Suppliers(sup_id)
)`
connection.execute(query3,(err)=>{if(err){console.log(err);
}else{console.log("Table Products Created Successfuly");
}}) 
let query4=`CREATE TABLE IF NOT EXISTS sales(
    sales_id INT(11) AUTO_INCREMENT PRIMARY KEY,
    quantity_sold INT(11) NOT NULL,
    sale_date DATE,
    product_id INT(11),
    FOREIGN KEY(product_id) REFERENCES Products(pro_id))`
    connection.execute(query4,(err)=>{if(err){console.log(err);
}else{console.log("Table Sales Created Successfuly");
}})
const port=3000
app.listen(port,()=>{
    console.log("application run on port",port);
    
})
