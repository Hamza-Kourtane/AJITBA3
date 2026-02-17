const axios = require('axios');
const fs = require('fs');
const FormData = require('form-data');
const path = require('path');

const API_URL = 'http://localhost:5000/api';

async function testUpload() {
    try {
        console.log('1. Testing Image Upload...');

        // Create a dummy file
        const filePath = path.join(__dirname, 'test_image.jpg');
        if (!fs.existsSync(filePath)) {
            fs.writeFileSync(filePath, 'dummy content');
        }

        const form = new FormData();
        form.append('image', fs.createReadStream(filePath));

        const res = await axios.post(`${API_URL}/upload`, form, {
            headers: {
                ...form.getHeaders()
            }
        });

        console.log('Upload Response:', res.data);

        if (typeof res.data === 'string' && res.data.startsWith('http')) {
            console.log('✅ SUCCESS: Image uploaded to Cloudinary');
            return res.data;
        } else {
            console.error('❌ FAILURE: Response is not a URL');
            return null;
        }
    } catch (error) {
        console.error('❌ FAILURE: Upload failed', error.response ? error.response.data : error.message);
        return null;
    }
}

testUpload();
