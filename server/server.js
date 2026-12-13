import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT||5000;

app.use(express.json());

app.use('')

const dist = path.join(__dirname, '../dist');
app.use(express.static(dist));
app.use((req, res) => {
  res.sendFile(path.join(dist, 'index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));