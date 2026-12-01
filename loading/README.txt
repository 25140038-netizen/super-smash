SUPER SMASH ISLAND CLOUD - ACTUALIZACION 01-12-2026

CAMBIOS
- Parkour de lava: generacion continua de plataformas con zona de precarga por encima de la camara.
- Derrota Arcade: el panel aparece inmediatamente y no espera la respuesta de Render para mostrar controles.
- Frontend estatico: pantalla de carga personalizada que consulta /api/health y entra al juego al estar listo.
- API preparada para CORS con credenciales entre frontend y backend.

DESPLIEGUE RECOMENDADO EN RENDER (DOS SERVICIOS)
1) Backend: crea un Web Service desde la carpeta backend. Build: npm install. Start: npm start. Conserva DATABASE_URL y SESSION_SECRET actuales.
2) Backend env: FRONTEND_ORIGIN=https://URL-DE-TU-STATIC-SITE.onrender.com. Si usas dominios realmente distintos, configura COOKIE_SAME_SITE=none (HTTPS obligatorio).
3) Frontend: crea un Static Site apuntando a frontend-static; no requiere build command y publica la carpeta frontend-static.
4) Antes de desplegar el Static Site, edita frontend-static/config.js y cambia TU-SERVICIO-BACKEND por el dominio real del Web Service.
5) Una vez creado el Static Site, copia su URL exacta a FRONTEND_ORIGIN en el backend y redepliega el backend.
6) El frontend usa index.html como pantalla de espera y game.html como juego. No cambies los nombres.

IMPORTANTE
- Esta arquitectura deja visible la pantalla personalizada mientras el backend despierta. No modifica ni reemplaza la pantalla interna de Render.
- El ZIP no contiene tus secretos ni datos de Neon. Conserva las variables actuales de Render.
- El backend conserva tambien public/index.html como acceso directo de compatibilidad.
- Los iconos PWA referenciados por el manifest deben copiarse a frontend-static/icons si no existen ya en tu repositorio; la instalacion del sitio funciona sin ellos, pero conviene mantener los iconos originales.
