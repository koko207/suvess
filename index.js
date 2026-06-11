const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const fs = require("fs");
const multer = require("multer");
const path = require("path");


const app = express();
app.use(express.json());
app.use(cors());

const con = mysql.createConnection({
    host:"sql12.freesqldatabase.com",
    user : "sql12819895",
    password : "xXNnbnrGIp",
    database : "sql12819895",
    port : 3306

});

const storage=multer.memoryStorage();
const upload = multer({storage});


app.post("/ss", upload.single("file"), (req, res) => {
    let sql = "insert into student values(?, ?, ?, ?,?)";
    let data = [req.body.rno, req.body.name, req.body.marks, req.file.buffer, req.file.mimetype];
    con.query(sql, data, (error, response) => {
        if (error)      res.send(error);
        else            res.send(response);
    });
});

app.get("/gs", (req, res) => {
    let sql = "select rno,name,marks,file,mime from student";
    con.query(sql, (error, result) => {
        if (error){      
		res.send(error);
	}
        else{
		let alldata=result.map((row)=>{
			return{rno:row.rno,
				name:row.name,
				marks:row.marks,
				file:row.file.toString("base64"),
				mime:row.mime
			};
		});
		res.send(alldata);
	}
           
    });
});

app.delete("/ds", (req, res) => {
    let sql = "delete from student where rno = ?";
    let data = [req.body.rno];

    con.query(sql, data, (error, response) => {
        if (error)      res.send(error);
        else            res.send(response);
    });
});

app.listen(5000, () => {
    console.log("ready @ 5000 ");
});