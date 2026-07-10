# YachayLink PRO

## Plataforma Web de Apoyo Educativo para Estudiantes de Bajos Recursos en Huancayo

YachayLink PRO es una aplicación web desarrollada para mi Examen Final del curso de Programación Web. La plataforma busca contribuir a la reducción de brechas educativas mediante la conexión entre estudiantes, voluntarios y donantes en un entorno digital seguro, organizado y orientado al impacto social.

---

# Tecnologías utilizadas

## Frontend
- React
- Vite
- Axios
- CSS3

## Backend
- Node.js
- Express.js

## Base de Datos
- SQLite

## Seguridad
- JWT (JSON Web Token)
- bcrypt
- Helmet
- CORS

## Arquitectura
- MVC (Model - View - Controller)
- API REST

---

# Funcionalidades implementadas

✅ Autenticación mediante JWT
✅ Gestión de recursos educativos
✅ Gestión de solicitudes de apoyo académico
✅ Gestión de donaciones educativas
✅ Dashboard de indicadores de impacto social
✅ Arquitectura MVC
✅ Seguridad mediante JWT, bcrypt, Helmet y CORS
✅ Diseño responsive
✅ Registro de auditoría y trazabilidad

---

# Instalación y ejecución

## Backend

```bash
cd backend
cp .env.example .env
npm install
npm run seed
npm run dev
```

Backend disponible en:

```text
http://localhost:4000
```

---

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend disponible en:

```text
http://localhost:5173
```

---

# Usuarios de prueba

## Administrador

```text
Correo: admin@yachaylink.pe
Contraseña: Admin12345
```

## Estudiante

```text
Correo: estudiante@yachaylink.pe
Contraseña: Estu12345
```

## Voluntario

```text
Correo: voluntario@yachaylink.pe
Contraseña: Volun12345
```

---

# Estructura del proyecto

```text
EF_OLAGUIBEL_YachayLink
│
├── backend
│   ├── controllers
│   ├── routes
│   ├── middleware
│   ├── config
│   ├── database
│   ├── seed
│   └── server.js
│
├── frontend
│   ├── src
│   │   ├── assets
│   │   ├── services
│   │   ├── App.jsx
│   │   └── style.css
│   │
│   └── vite.config.js
│
└── README.md
```

---

# Módulos del sistema

## Recursos educativos

Permite registrar, consultar y gestionar materiales educativos compartidos por la comunidad.

## Solicitudes de apoyo

Permite registrar solicitudes académicas realizadas por estudiantes y gestionar su atención por parte de voluntarios.

## Donaciones educativas

Permite registrar materiales donados y realizar seguimiento de su asignación.

## Dashboard ejecutivo

Presenta indicadores relacionados con:

- Estudiantes beneficiados
- Voluntarios activos
- Recursos compartidos
- Solicitudes atendidas
- Materiales gestionados
- Impacto social

---

# Seguridad implementada

### JWT

Autenticación segura basada en tokens.

### bcrypt

Protección de contraseñas mediante cifrado.

### Helmet

Protección mediante cabeceras HTTP seguras.

### CORS

Control de acceso entre aplicaciones.

### Roles

Control de acceso por perfil de usuario.

---

# Impacto social

YachayLink PRO contribuye a la reducción de brechas educativas mediante:

- Acceso organizado a recursos educativos.
- Atención de solicitudes académicas.
- Gestión transparente de donaciones.
- Participación comunitaria.
- Seguimiento mediante indicadores de impacto social.

---

# Cumplimiento de la consigna

✅ Framework moderno (React)
✅ Backend Node.js + Express
✅ Arquitectura MVC
✅ API REST
✅ CRUD completo
✅ Autenticación y autorización
✅ Seguridad web básica
✅ Dashboard de indicadores
✅ Diseño responsive
✅ Documentación técnica
✅ Impacto social
✅ Ética y responsabilidad profesional

---

# Autor

**Pablo Saulo Olaguibel Gastelumendi**

Curso: Programación Web
Universidad Continental
Ingeniería de Sistemas e Informática
Año: 2026

---