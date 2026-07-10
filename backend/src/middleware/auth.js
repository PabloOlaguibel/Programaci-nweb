import jwt from 'jsonwebtoken';
export function authRequired(req,res,next){ const h=req.headers.authorization||''; const token=h.startsWith('Bearer ')?h.slice(7):null; if(!token) return res.status(401).json({message:'Token requerido'}); try{req.user=jwt.verify(token,process.env.JWT_SECRET); next();}catch(e){res.status(401).json({message:'Token inválido'});} }
export const allowRoles=(...roles)=>(req,res,next)=> roles.includes(req.user.rol)?next():res.status(403).json({message:'No autorizado'});
