import sqlite3 from 'sqlite3';
import dotenv from 'dotenv';
dotenv.config();
const sqlite = sqlite3.verbose();
export const db = new sqlite.Database(process.env.DB_FILE || './src/database/yachaylink_pro.sqlite');
export const run = (sql, params=[]) => new Promise((resolve,reject)=>db.run(sql, params, function(err){err?reject(err):resolve(this)}));
export const all = (sql, params=[]) => new Promise((resolve,reject)=>db.all(sql, params, (err,rows)=>err?reject(err):resolve(rows)));
export const get = (sql, params=[]) => new Promise((resolve,reject)=>db.get(sql, params, (err,row)=>err?reject(err):resolve(row)));
export async function initDb(){
 await run(`CREATE TABLE IF NOT EXISTS usuarios(id INTEGER PRIMARY KEY AUTOINCREMENT,nombre TEXT NOT NULL,correo TEXT UNIQUE NOT NULL,password TEXT NOT NULL,rol TEXT CHECK(rol IN ('admin','estudiante','voluntario')) NOT NULL,telefono TEXT,distrito TEXT,estado INTEGER DEFAULT 1,fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP)`);
 await run(`CREATE TABLE IF NOT EXISTS recursos(id INTEGER PRIMARY KEY AUTOINCREMENT,titulo TEXT NOT NULL,descripcion TEXT,curso TEXT,tipo TEXT,enlace TEXT,usuario_id INTEGER,impacto INTEGER DEFAULT 1,fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(usuario_id) REFERENCES usuarios(id))`);
 await run(`CREATE TABLE IF NOT EXISTS solicitudes(id INTEGER PRIMARY KEY AUTOINCREMENT,estudiante_id INTEGER NOT NULL,voluntario_id INTEGER,curso TEXT NOT NULL,descripcion TEXT,estado TEXT DEFAULT 'pendiente' CHECK(estado IN ('pendiente','en proceso','atendido')),urgencia TEXT DEFAULT 'media',fecha_solicitud DATETIME DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(estudiante_id) REFERENCES usuarios(id),FOREIGN KEY(voluntario_id) REFERENCES usuarios(id))`);
 await run(`CREATE TABLE IF NOT EXISTS donaciones(id INTEGER PRIMARY KEY AUTOINCREMENT,donante TEXT NOT NULL,tipo_material TEXT NOT NULL,descripcion TEXT,estado TEXT DEFAULT 'registrado' CHECK(estado IN ('registrado','asignado','entregado')),beneficiario_id INTEGER,cantidad INTEGER DEFAULT 1,fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,FOREIGN KEY(beneficiario_id) REFERENCES usuarios(id))`);
 await run(`CREATE TABLE IF NOT EXISTS auditoria(id INTEGER PRIMARY KEY AUTOINCREMENT,accion TEXT,modulo TEXT,detalle TEXT,fecha DATETIME DEFAULT CURRENT_TIMESTAMP)`);
}
export async function audit(accion,modulo,detalle){ await run('INSERT INTO auditoria(accion,modulo,detalle) VALUES(?,?,?)',[accion,modulo,detalle]); }
