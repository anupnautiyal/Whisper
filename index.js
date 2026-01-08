import express from 'express';
import axios from 'axios'; 

const app = express();
const port = 3000;
const API_URL = 'https://secrets-api.appbrewery.com/random';

app.use(express.static('public'));

app.get('/', async (req, res) => {
        try {
            const result = await axios.get(API_URL);
            res.render('index.ejs', {
                secret: result.data.secret,
                user: result.data.username
            });
        } catch (error) {
            console.error('Error fetching secret:', error);
            res.status(500).send('Error fetching secret');
        }

    });

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

