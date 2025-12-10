const express = require('express');
const cors = require('cors');

const app = express();
const router = express.Router();
const PORT = process.env.PORT || 5001;

// The res.json line must be INSIDE the curly braces
router.get('/', cors(), (req, res) => {
    res.json({ message: 'Hello Render!' });
});

app.use('/', router);

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});

// Added the missing "=" sign
module.exports = app;