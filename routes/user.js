const express = require("express");
const router = express.Router();
const userController = require("../controller/usercontroller");
router.post("/delete/:id", userController.deleteMarksheet);


router.get("/",(req,res)=>{
    res.render("marksheet");
});

router.post("/add", userController.addMarksheet);
router.get("/view", userController.viewMarksheet);
router.get("/select/:id",userController.select);
router.post("/delete/:id",(req,res)=>{
    const id = req.params.id;
    const sql = "DELETE FROM marksheet WHERE id = ?";
    db.query(sql,[id],(err,result)=>{
        if (err) throw err
        res.redirect("/view");
    });

});

module.exports = router;
