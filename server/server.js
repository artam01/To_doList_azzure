const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/data', (req, res) => {
    res.json({ message: "Përshëndetje nga Cloud Backend!" });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Serveri po punon ne portin ${PORT}`));