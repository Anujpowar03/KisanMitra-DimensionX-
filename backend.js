require('dotenv').config();
const express = require('express');
const app = express();

const voiceHandler = require('./voice');

app.use(express.json());
app.post('/voice', voiceHandler);

app.listen(8080, () => {
  console.log('KisanVaani backend running on port 8080');
});
