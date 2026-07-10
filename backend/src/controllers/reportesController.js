import {get,all} from '../config/db.js';
export async function impacto(req,res){
 const usuarios=await get('SELECT COUNT(*) total FROM usuarios WHERE estado=1');
 const estudiantes=await get("SELECT COUNT(*) total FROM usuarios WHERE rol='estudiante' AND estado=1");
 const voluntarios=await get("SELECT COUNT(*) total FROM usuarios WHERE rol='voluntario' AND estado=1");
 const recursos=await get('SELECT COUNT(*) total FROM recursos');
 const atendidas=await get("SELECT COUNT(*) total FROM solicitudes WHERE estado='atendido'");
 const pendientes=await get("SELECT COUNT(*) total FROM solicitudes WHERE estado='pendiente'");
 const proceso=await get("SELECT COUNT(*) total FROM solicitudes WHERE estado='en proceso'");
 const donaciones=await get("SELECT COUNT(*) total FROM donaciones WHERE estado='entregado'");
 const materiales=await get('SELECT COALESCE(SUM(cantidad),0) total FROM donaciones');
 const auditoria=await all('SELECT * FROM auditoria ORDER BY id DESC LIMIT 8');
 res.json({usuarios:usuarios.total,estudiantes:estudiantes.total,voluntarios:voluntarios.total,recursos:recursos.total,solicitudes_atendidas:atendidas.total,solicitudes_pendientes:pendientes.total,solicitudes_proceso:proceso.total,donaciones_entregadas:donaciones.total,materiales:materiales.total,auditoria});
}
