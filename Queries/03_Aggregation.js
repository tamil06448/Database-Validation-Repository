db.employees.aggregate([
{$match:{status:"Active"}},
{$group:{_id:"$department",count:{$sum:1}}},
{$sort:{count:-1}}
])