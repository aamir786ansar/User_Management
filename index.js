const {faker} = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require('express');
const app = express();
const path = require('path');
const methodOverride = require('method-override');
const { v4: uuidv4 } = require("uuid");
 
app.use(methodOverride('_method'));
app.use(express.urlencoded({extended:true}));

app.set('view engine','ejs');

app.set("views",path.join(__dirname,"/views"));


const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "123456789",
  database: "delta_app",
});

let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password()
  ];
};

// let q = "INSERT INTO user (id,username,email,password) VALUES ?";

// let data = []; 

// for(let i =1;i<=100;i++){
//     data.push(getRandomUser());
// }

// console.log(getRandomUser());

//home route
app.get("/",(req,res)=>{
let q =  "SELECT COUNT(*) FROM user";
try{
  connection.query(q , (err, result) => {
    if(err) throw err;
     let count = result[0]['COUNT(*)'];
    res.render("home.ejs",{count});
  } );
}catch(err){
  console.error("Error executing query: ", err);
  res.send("some error in DB");
} 
});

//show route 
app.get("/user", (req, res) => {
  let q = "SELECT * FROM user";

  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result;
      // console.log(user);
      res.render("showuser.ejs", {user});
    });
  } catch (err) {
    console.error("Error executing query:", err);
    res.send("some error occurred");
  }
});

app.get("/user/:id/edit",(req,res)=>{
     let {id} = req.params;
     let q  = `SELECT * FROM user WHERE ID = '${id}'`;
    try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      console.log(user);
      res.render("edit.ejs", {user});
    });
  } catch (err) {
    res.send("some error occurred");
  }

});

//update route
app.patch("/user/:id",(req,res)=>{

let {id} = req.params;
let {password:formpass , username:newusername} = req.body;
     let q  = `SELECT * FROM user WHERE ID = '${id}'`;
    try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      let user = result[0];
      if(formpass!=user.password){
        res.send("Incorrect password");
      }else{
      let q2 = `UPDATE user SET username = '${newusername}' WHERE id = '${id}'`;
      connection.query(q2, (err, result) => {
        if (err) throw err;
        res.redirect("/user");
      }); 
      }
    });
  }  catch (err) {
    res.send("some error occurred");
  }
   
  });

// insert route
  app.get("/user/new", (req, res) => {
    res.render("adduser.ejs");
});

  app.post("/user",(req,res)=>{
   let {username,email,password}= req.body;
   let id = uuidv4();
  let q = "INSERT INTO user (id, username, email, password) VALUES (?, ?, ?, ?)";

  try{
    connection.query(q,[id,username,email,password],(err,result)=>{
      if (err) throw err;
      res.redirect("/user");
    });

  }catch(err){
    console.error("Error executing query: ", err);
    res.send("some error occurred");
  }

  });

  //delete route
  app.delete("/user/:id",(req,res)=>{
    let {id} = req.params;
    let q = `DELETE FROM user WHERE id = '${id}'`;
    try{
      connection.query(q,(err,result)=>{
        if(err) throw err;
        res.redirect("/user");
      });
    }catch(err){
      console.error("Error executing query: ", err);
      res.send("some error occurred");
    }
  });

app.listen("8080",()=>{
  console.log("Server is running on port 8080");
});



// try{
//   connection.query(q , [data], (err, results) => {
//     if(err) throw err;
//     console.log(results);
//   });

// } catch(err){
//   console.error("Error executing query: ", err);
// }

// connection.end();