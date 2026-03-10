import express from 'express';

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send(`
        <body style="font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background-color: #f4f4f4;">
            <div style="text-align: center; border: 1px solid #ccc; padding: 2rem; background: #fff; border-radius: 8px;">
                <h1>Selamat Datang</h1>
                <p>Node JS Express Project - Herdyansah</p>
            </div>
        </body>
    `);
});

app.get('/AboutMe', (req, res) => {
    res.send(`
        <body style="font-family: monospace; padding: 2rem; line-height: 1.6;">
            <h2>Biodata Mahasiswa</h2>
            <hr>
            <p><strong>Nama:</strong> Herdyansah</p>
            <p><strong>NPM:</strong> 23552011355</p>
            <p><strong>Status:</strong> Aktif</p>
        </body>
    `);
});

const userEndpoint = '/user/herdy';

app.get(userEndpoint, (req, res) => {
    res.status(200).json({ message: "GET Herdyansah success", status: 200 });
});

app.post(userEndpoint, (req, res) => {
    res.status(200).json({ message: "POST Herdyansah success", status: 200 });
});

app.put(userEndpoint, (req, res) => {
    res.status(200).json({ message: "PUT Herdyansah success", status: 200 });
});

app.patch(userEndpoint, (req, res) => {
    res.status(200).json({ message: "PATCH Herdyansah success", status: 200 });
});

app.delete(userEndpoint, (req, res) => {
    res.status(200).json({ message: "DELETE Herdyansah success", status: 200 });
});

app.listen(PORT, () => {
    console.log(`Server Herdyansah running at http://localhost:${PORT}`);
});
