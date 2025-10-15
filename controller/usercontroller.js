const mysql = require("mysql2");

// DB Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "school"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

// Insert Marksheet
const addMarksheet = (req, res) => {
  const { name, roll, tamil, english, maths, science, social } = req.body;

  // Calculate total
  const total = parseInt(tamil) + parseInt(english) + parseInt(maths) + parseInt(science) + parseInt(social);

  const sql = `INSERT INTO marksheet (name, roll, tamil, english, maths, science, social, total) 
               VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [name, roll, tamil, english, maths, science, social, total], (err, result) => {
    if (err) throw err;
    res.redirect("/view");
  });
};

// View Marksheet
const viewMarksheet = (req, res) => {
  const sql = "SELECT * FROM marksheet";
  db.query(sql, (err, results) => {
    if (err) throw err;
    res.render("viewmarks", { data: results });
  });
};


// Select
const select=(req,res)=>{
  const {id}=req.params
  console.log(id)
  qry="SELECT * FROM marksheet WHERE id=?"
  db.query(qry,[id],(err,result)=>{
    if (err){
      console.log(err)
    }
    res.render("select",{res:result[0]})
  })
}

//Delete
const deleteMarksheet = (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM marksheet WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) throw err;
    res.redirect("/view");
  });
};

module.exports = { addMarksheet, viewMarksheet ,select,deleteMarksheet};
