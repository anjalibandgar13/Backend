// const multer = require('multer');

// const storage = multer.diskStorage({
//     destination: (req, file, cb) => {
//         cb(null, './temp/uploads')
//         // This is the directory where the uploaded files will be stored
//         // Ensure that this directory exists and is writable by the application 
//     },
//     filename: (req, file, cb) => {          
//         cb(null, Date.now() + '-' + file.originalname)
//         // This generates a unique filename by prepending the current timestamp to the original filename
//         // This helps to avoid filename collisions in the upload directory
//         // The filename will be in the format: timestamp-originalfilename
//     }           
// })

// module.exports = multer({ storage});
// This exports a multer middleware that can be used in routes to handle file uploads

const multer = require('multer');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './temp/uploads'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});

module.exports = multer({ storage });
