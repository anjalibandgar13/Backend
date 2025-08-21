const { v2 } = require('cloudinary');
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

v2.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,  // Your Cloudinary cloud name       
    api_key: process.env.CLOUDINARY_API_KEY,        // Your Cloudinary API key
    api_secret: process.env.CLOUDINARY_API_SECRET,  // Your Cloudinary API secret
})
const uploadCloudinary = async (localPath) => {
    try {
        console.log(process.env.CLOUDINARY_CLOUD_NAME, process.env.CLOUDINARY_API_KEY, process.env.CLOUDINARY_API_SECRET);
        // Upload the image to Cloudinary
        const response = await v2.uploader.upload(localPath)
        fs.unlinkSync(localPath); // Delete the local file after upload

        return response;
    } catch (error) {
        console.error("Error uploading to Cloudinary:", error);
        throw new error("internal server error from cloudinary upload");
    }
}

module.exports = uploadCloudinary;