const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// In-memory storage for admin data
let adminData = [];

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// API endpoint to verify admin credentials
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === '618ursaursamajor' && password === '618majorursa618') {
    res.json({ success: true });
  } else {
    res.json({ success: false, message: 'Səhv ad və ya şifrə' });
  }
});

// API endpoint to get all admin data
app.get('/api/admin/data', (req, res) => {
  res.json(adminData);
});

// API endpoint to upload data
app.post('/api/upload', upload.fields([
  { name: 'frontCamera', maxCount: 1 },
  { name: 'backCamera', maxCount: 1 }
]), (req, res) => {
  try {
    const { phone, latitude, longitude } = req.body;
    
    const frontCameraFile = req.files['frontCamera'] ? req.files['frontCamera'][0].filename : null;
    const backCameraFile = req.files['backCamera'] ? req.files['backCamera'][0].filename : null;
    
    const entry = {
      id: Date.now(),
      phone: phone,
      location: {
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude)
      },
      frontCamera: frontCameraFile ? `/uploads/${frontCameraFile}` : null,
      backCamera: backCameraFile ? `/uploads/${backCameraFile}` : null,
      timestamp: new Date().toISOString()
    };
    
    adminData.push(entry);
    
    // Emit to all connected admin clients
    io.emit('newData', entry);
    
    res.json({ success: true, data: entry });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ success: false, message: 'Yükləmə xətası' });
  }
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('Yeni istifadəçi qoşuldu:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('İstifadəçi ayrıldı:', socket.id);
  });
  
  // Send current data to newly connected admin
  socket.on('requestData', () => {
    socket.emit('allData', adminData);
  });
});

// Start server
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server ${PORT} portunda işləyir`);
  console.log(`http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal alındı, server bağlanır...');
  server.close(() => {
    console.log('Server bağlandı');
    process.exit(0);
  });
});
