// const db = require("../config/db");

// exports.getAllBrand = () => {
//   const SQL = "SELECT * FROM tblbrand";
//   return db.query(SQL);
// };

// exports.getBrandById = (id) => {
//   const SQL = "SELECT * FROM tblbrand WHERE BrandId=?";
//   return db.query(SQL, [id]);
// };

// exports.createBrand = (CategoryName, Description, Date) => {
//   const SQL = `INSERT INTO tblbrand (BrandName, Description, Date) VALUES (?, ?, ?)`;
//   return db.query(SQL, [CategoryName, Description, Date]);
// };

// exports.deleteBrand = (id) => {
//   const SQL = "DELETE FROM tblbrand WHERE BrandId = ?";
//   return db.query(SQL, [id]);
// };

// exports.updateBrand = (CategoryName, Description, Date, id) => {
//   const SQL = `UPDATE tblbrand SET CategoryName = ?, Description = ?, Date = ? WHERE BrandId = ?`;
//   return db.query(SQL, [CategoryName, Description, Date, id]);
// };
