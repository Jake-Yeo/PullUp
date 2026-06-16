db.getSiblingDB(process.env.MONGO_INITDB_DATABASE);

db.createUser({
    user: "user",
    pwd: "password",
    roles: ["readWrite"],
});

db.test.insertOne({ name: "hello" })