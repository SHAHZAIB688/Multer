// const express = require('express')
// const path = require('path')
// const app = express()
// const upload = require('./config/multerConfig')

// app.use(express.json())
// app.use(express.static(path.join(__dirname,'public')))
// app.use(express.urlencoded({extended:true}))
// app.set('view engine','ejs')

// app.get('/',(req,res)=>{
//     res.render('index')
// })

// app.post('/upload',upload.single('image'),(req,res)=>{
//     console.log(req.file);
//     res.send("File Uploaded")
// })

// app.listen(3000)


const express = require('express')
const path = require('path')
const app = express()
const multer  = require('multer')
// const upload = require('./config/multerConfig')

app.use(express.json())
app.use(express.static(path.join(__dirname,'public')))
app.use(express.urlencoded({extended:true}))
app.set('view engine','ejs')
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname,'public','images','uploads'))
  },
  filename: function (req, file, cb) {
    return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
   }
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = [
    'application/pdf',
    'image/jpeg',
    'image/jpg',
    'image/png'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, JPG, JPEG and PNG files are allowed'));
  }
};

const upload = multer({ storage: storage,fileFilter })

app.get('/',(req,res)=>{
    res.render("index")
})

app.post('/upload',upload.single('image'),(req,res)=>{
    console.log(req.file);
    res.send("File Uploaded")
})

app.post('/upload-pdf', upload.single('pdf'), (req, res) => {
  console.log(req.file);
  res.send('PDF Uploaded Successfully');
});

app.listen(3000)