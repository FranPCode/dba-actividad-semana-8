import { connect } from "mongoose";

export async function dbConnection() {
  await connect("mongodb://localhost:27017/lab08");
  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}
