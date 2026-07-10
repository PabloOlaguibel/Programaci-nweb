import {all,get,run,audit} from '../config/db.js';
export function makeCrud(table, fields, titleField='titulo'){
 return {
  list: async(req,res)=>{ const q=(req.query.q||'').toLowerCase(); let rows=await all(`SELECT * FROM ${table} ORDER BY id DESC`); if(q){ rows=rows.filter(r=>Object.values(r).join(' ').toLowerCase().includes(q)); } res.json(rows); },
  detail: async(req,res)=>{const row=await get(`SELECT * FROM ${table} WHERE id=?`,[req.params.id]);row?res.json(row):res.status(404).json({message:'No encontrado'})},
  create: async(req,res)=>{const names=fields.filter(f=>req.body[f]!==undefined && req.body[f]!==null); if(!names.length)return res.status(400).json({message:'Sin datos'}); const vals=names.map(f=>req.body[f]);const r=await run(`INSERT INTO ${table}(${names.join(',')}) VALUES(${names.map(()=>'?').join(',')})`,vals);await audit('CREATE',table,req.body[titleField]||JSON.stringify(req.body).slice(0,80));res.status(201).json({id:r.lastID,...req.body});},
  update: async(req,res)=>{const names=fields.filter(f=>req.body[f]!==undefined); if(!names.length)return res.status(400).json({message:'Sin datos'}); await run(`UPDATE ${table} SET ${names.map(f=>f+'=?').join(',')} WHERE id=?`,[...names.map(f=>req.body[f]),req.params.id]);await audit('UPDATE',table,`id ${req.params.id}`);res.json({id:req.params.id,...req.body});},
  remove: async(req,res)=>{await run(`DELETE FROM ${table} WHERE id=?`,[req.params.id]);await audit('DELETE',table,`id ${req.params.id}`);res.json({message:'Registro eliminado'});}
 }
}
