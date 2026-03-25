import mongoose from "mongoose";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import { v4 as uuid } from "uuid";
import { v2 as cloudinary } from "cloudinary";
import { getBase64, getSockets } from "../lib/helper.lib.js";

dotenv.config({
  path: "./.env",
});

const cookieOptions = {
  maxAge: 15 * 24 * 60 * 60 * 1000,
  httpOnly: true,
  secure: true,
  sameSite: "none",
};

const connectDB = (uri) => {
  mongoose
    .connect(uri, { dbName: process.env.DBNAME })
    .then((data) => {
      console.log(`Connected to DB : ${data.connection.host}`);
    })
    .catch((err) => {
      throw err;
    });
};

const sendToken = (res, code, user, message) => {
  const token = jwt.sign({ _id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "15d",
  });

  return res.status(code).cookie("chatify-token", token, cookieOptions).json({
    success: true,
    user,
    message,
  });
};

const emitEvent = (req, event, users, data) => {
  const io = req.app.get("io");
  const usersSocket = getSockets(users);
  io.to(usersSocket).emit(event, data);
};

const uploadFilesToCloudinary = async (files = []) => {
  const uploadPromises = files.map((file) => {
    return new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        getBase64(file),
        {
          resource_type: "auto",
          public_id: uuid(),
        },
        (err, result) => {
          if (err) {
            reject(err);
          } else {
            resolve(result);
          }
        },
      );
    });
  });
  try {
    const results = await Promise.all(uploadPromises);

    const formattedResults = results.map(({ url, public_id }) => ({
      url,
      public_id,
    }));
    return formattedResults;
  } catch (error) {
    throw new Error("Error uploading files to Cloudinary", error);
  }
};

const deleteFilesFromCloudinary = async (public_ids) => {};

export {
  cookieOptions,
  connectDB,
  sendToken,
  emitEvent,
  deleteFilesFromCloudinary,
  uploadFilesToCloudinary,
};
