import { Permission } from "node-appwrite";
import { questionAttachmentBucket } from "@/models/name";
import { storage } from "./config";

export default async function getOrCreateStorage() {
  try {
    await storage.getBucket(questionAttachmentBucket);
    console.log("Storage Connected");
  } catch (error) {
    try {
      await storage.createBucket(
        questionAttachmentBucket,
        questionAttachmentBucket,
        [
          Permission.create("users"),
          Permission.read("any"),
          Permission.read("users"),
          Permission.update("users"),
          Permission.delete("users"),
        ],
        false, // fileSecurity
        true,  // enabled
        undefined, // maximumFileSize
        ["jpg", "png", "gif", "jpeg", "webp", "heic"] // allowedFileExtensions
      );
      console.log("Storage Created");
      console.log("Storage Connected");
    } catch (error) {
      console.error("Error creating storage:", error);
    }
  }
}