// Validate duplicate asset IDs
db.assets.aggregate([
{$group:{_id:"$assetId",count:{$sum:1}}},
{$match:{count:{$gt:1}}}
])