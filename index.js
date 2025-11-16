import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/conductores', async (req, res) => {
  try {
    const { nombre, apellido, licencia, telefono } = req.body;
    const q = `INSERT INTO conductores(nombre, apellido, licencia, telefono)
               VALUES ($1,$2,$3,$4) RETURNING *`;
    const r = await pool.query(q, [nombre, apellido, licencia, telefono]);
    res.status(201).json(r.rows[0]);
  } catch (e) {
    res.status(500).json({ error: 'Error' });
  }
});

app.get('/conductores/:licencia', async (req, res) => {
  const r = await pool.query("SELECT * FROM conductores WHERE licencia=$1",[req.params.licencia]);
  if (r.rows.length===0) return res.status(404).json({error:"No encontrado"});
  res.json(r.rows[0]);
});

app.get('/conductores', async (req,res)=>{
  const r = await pool.query("SELECT * FROM conductores ORDER BY id");
  res.json(r.rows);
});

app.get('/', (req,res)=>res.send('API Transportista OK'));

app.listen(PORT, ()=>console.log('OK '+PORT));
