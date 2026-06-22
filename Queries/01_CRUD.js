// Insert
db.employees.insertOne({name:"John",role:"QA",exp:4.5})
// Find
db.employees.find({})
// Update
db.employees.updateOne({name:"John"},{$set:{role:"Senior QA"}})
// Delete
db.employees.deleteOne({name:"John"})