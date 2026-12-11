# Super Smash Island: checklist de beta

Esta lista sirve para la revisión manual antes de abrir la beta. Las comprobaciones automáticas de `npm test` son estáticas y no certifican el funcionamiento real del juego.

## 1. Preparación técnica
- [ ] Ejecutar `npm test` y confirmar que todas las comprobaciones pasan.
- [ ] Confirmar en Render que el último despliegue está en estado **Live**.
- [ ] Confirmar que `/api/health` responde `ok: true` con la base de datos conectada.
- [ ] Revisar variables de producción: `DATABASE_URL`, `SESSION_SECRET` (32+ caracteres) y credencial de administración configurada de forma privada.
- [ ] Confirmar que no hay secretos ni archivos `.env` dentro del repositorio.

## 2. Cuentas y persistencia
- [ ] Crear una cuenta de prueba y comprobar que inicia sesión automáticamente.
- [ ] Cerrar sesión, volver a entrar y recargar la página.
- [ ] Cambiar personaje, accesorios y avatar; comprobar que persisten tras cerrar y abrir.
- [ ] Ganar una partida y comprobar monedas/copas; recargar y confirmar que no se duplican.
- [ ] Probar una cuenta en dos dispositivos y verificar que el perfil se mantiene coherente.
- [ ] Confirmar que una cuenta no puede leer ni modificar el perfil privado de otra.

## 3. Partidas y arcade
- [ ] Probar combate local contra bot en cada dificultad.
- [ ] Probar zombis, jefe y recompensas.
- [ ] Abrir dos navegadores/dispositivos con dos cuentas distintas.
- [ ] Enviar, recibir, aceptar y rechazar invitaciones.
- [ ] Probar cada modo PvP habilitado, incluyendo parkour.
- [ ] Terminar una partida, usar revancha en la misma sala y salir de la sala.
- [ ] Desconectar internet durante una partida y comprobar recuperación sin duplicar recompensas.

## 4. Interfaz y dispositivos
- [ ] PC: teclado, ratón, ventanas pequeñas y pérdida/restauración de foco.
- [ ] Android: controles táctiles, rotación, pantalla completa y botones sin quedarse pulsados.
- [ ] Instalar PWA, abrirla con conexión y después abrirla con conexión lenta.
- [ ] Abrir sin conexión y comprobar que el shell/juego cargan; confirmar que las funciones online indican claramente que requieren internet.
- [ ] Actualizar una versión y confirmar que el Service Worker reemplaza el shell antiguo sin mostrar la página de suspensión de Render.

## 5. Tienda, progreso y moderación
- [ ] Comprar/equipar personajes y accesorios; revisar saldo antes y después.
- [ ] Probar ruleta, misiones, rachas y recompensas una sola vez por periodo.
- [ ] Subir, equipar y eliminar una foto personalizada; revisar límites y coste.
- [ ] Probar nombres, fotos y comentarios inapropiados con cuentas de prueba y moderación administrativa.
- [ ] Verificar que las funciones de administración solo responden a una cuenta administradora.

## Criterio para abrir beta
No anunciar lanzamiento público hasta completar las pruebas de cuentas/guardado, dos jugadores reales, recompensas y PWA. Registrar cada fallo con pasos para reproducirlo, dispositivo y captura o video.
