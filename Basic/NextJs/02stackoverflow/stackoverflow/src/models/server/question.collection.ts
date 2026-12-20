import {Permission} from "node-appwrite";
import {db,questionCollection} from "@/models/name";
import {databases} from "@/models/server/config";

export default async function createQuestionCollection() {
    await databases.createCollection(db, questionCollection, questionCollection,[
        Permission.read("any"),
        Permission.read("users"),
        Permission.create("users"), 
        Permission.update("users"),
        Permission.delete("users")
    ]);
    console.log("Question collection is created ")

    // Creating attributes and Indexes

    await Promise.all([
        databases.createStringAttribute(db, questionCollection, "title", 100, true),
        databases.createStringAttribute(db, questionCollection, "content", 10000, true),
        databases.createStringAttribute(db, questionCollection, "authorID", 50, true),
        databases.createStringAttribute(db, questionCollection, "tags", 50, true,undefined,true),
        databases.createIntegerAttribute(db, questionCollection, "attachmentId", false,0,50),
        console.log("Question Attributrs are created")

  



    ])
}