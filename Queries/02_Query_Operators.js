db.employees.find({exp:{$gte:3}})
db.employees.find({role:{$in:["QA","Developer"]}})
db.employees.find({name:/Jo/i})