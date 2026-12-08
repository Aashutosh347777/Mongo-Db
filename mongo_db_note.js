// Create Database and use it(if present already uses the database)
//     use <dbname>

// View the databases
//     show dbs

// create collection in a database
// -> first use the database   
//     db.createCollection("<collection_name>")

// drop collection
//     db.<collection_name>.drop()

// insert document
db.user.insertOne({name:"nitan"})

// insert many
db.user.insertMany([{name:"Aashutosh", age:"sweet 16"} -> Document,{name:"Someone Other than Aashutosh",age:"integer"}->Document])

// find
db.user.find({name:"<value>"})

// find operation with expressions
db.user.find({age:{$gt:18}})

// find by id
db.user.find({_id:ObjectId('<idhash>')})

// update Many and One are replaceable
db.user.updateMany(<filter>,{$set:{<filed>:<value>}})

{/* delete all the documents from a collection */}
db.user.deleteMany({})

{/* crud in product collection */}
{/* create product with three fields, name, price, and quantity -> preform read all product operation, update product with name laptop -> delte all the fields */}