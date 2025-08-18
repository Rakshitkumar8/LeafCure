const express = require('express');
const cors = require('cors');
const multer = require('multer');
const axios = require('axios');
const dotenv = require('dotenv');
const fs = require('fs');
const FormData = require('form-data');

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Set up Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, `leaf-${Date.now()}-${file.originalname}`);
  }
});

let plants = [
  { id: 1, name: 'Neem', uses: 'Antibacterial' },
  { id: 2, name: 'Tulsi', uses: 'Cough & Cold' }
];

// ✅ GET Method - Fetch all plants
app.get('/api/plants', (req, res) => {
  res.json(plants);
});

// ✅ PUT Method - Update a plant's uses
app.put('/api/plants/:id', (req, res) => {
  const { id } = req.params;
  const { uses } = req.body;

  const plant = plants.find(p => p.id === parseInt(id));
  if (plant) {
    plant.uses = uses;
    res.json({ message: 'Updated successfully', plant });
  } else {
    res.status(404).json({ error: 'Plant not found' });
  }
});

// ✅ DELETE Method - Remove a plant
app.delete('/api/plants/:id', (req, res) => {
  const { id } = req.params;
  plants = plants.filter(p => p.id !== parseInt(id));
  res.json({ message: `Plant with ID ${id} deleted`, plants });
});

const upload = multer({ storage: storage });

// Upload route
app.post('/api/detect', upload.single('leafImage'), async (req, res) => {
  try {
    const filePath = req.file.path;
    const formData = new FormData();
    formData.append('organs', 'leaf');
    formData.append('images', fs.createReadStream(filePath));

    const url = `${process.env.PLANTNET_API}?api-key=${process.env.PLANTNET_KEY}`;

    const response = await axios.post(url, formData, {
      headers: formData.getHeaders()
    });

    fs.unlinkSync(filePath); // Delete file after uploading

    res.json(response.data);
  } catch (error) {
    console.error('Error detecting plant:', error.message);
    res.status(500).json({ error: 'Leaf detection failed.' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running at http://localhost:${PORT}`);
});
