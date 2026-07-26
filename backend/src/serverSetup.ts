import cors from 'cors';
import express from 'express';

const app = express();
const port = process.env.PORT || 5000;

app.use(
	cors({
		origin: process.env.CLIENT_URL || 'http://localhost:443'
	})
);
app.use(express.json());

let bots = new Map();

export { bots, app, port };
