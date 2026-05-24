const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({ status: "Bug Engine Aktif", creator: "Sky" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Jalan di port ${PORT}`));
