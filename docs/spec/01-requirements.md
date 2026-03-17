# 1,2,3 Method Trainer - MVP Requirements

## Objetivo del MVP
Prototipo para docentes de tango argentino hispanohablantes que necesitan ensenar tango en ingles.

## Usuario objetivo
- Docentes de tango argentino de habla hispana (principalmente Argentina).
- Nivel de ingles: basico a intermedio.
- Contexto de uso: preparar y practicar instrucciones de clase de tango en ingles.

## Tarea unica del producto
Ensenar tango en ingles.

## Idioma de la interfaz
Toda la interfaz debe estar en espanol.

## No objetivos
- No practicar conversacion general en ingles.
- No incluir scoring de pronunciacion.

## Flujo MVP
1. Usuario inicia sesion en /login.
2. Ve propuesta de pago en /pricing (paywall prototipo).
3. Accede al panel en /dashboard.
4. Practica con:
   - /practice/quiz
   - /practice/write
5. Revisa su progreso en /history.

## Pantallas MVP
- /login: acceso simple por email/contrasena (o mock equivalente para prototipo).
- /pricing: paywall prototipo con planes visuales y CTA de continuar.
- /dashboard: resumen de sesiones y acceso a practicas.
- /practice/quiz: ejercicio cerrado de opciones/correcciones rapidas.
- /practice/write: ejercicio abierto de redaccion en ingles para correccion.
- /history: listado de intentos previos y resultados.

## Modelo minimo de datos locales (JSON)
Persistir todos los intentos localmente (cliente) en JSON.

Estructura minima por intento:
- user_id: string
- attempt_id: string
- practice_type: "quiz" | "write"
- prompt_id: string
- input_text: string | null
- result: object
- created_at: ISO-8601 string
- updated_at: ISO-8601 string

## Requisitos funcionales minimos
- Permitir realizar intentos en quiz y write.
- Guardar cada intento en almacenamiento local JSON con user_id y timestamps.
- Mostrar historial filtrado por user_id en /history.
- En /practice/write, mostrar correccion basada en formato JSON definido en 03-ai-feedback-format.md.

## Criterios de aceptacion MVP
- Todas las pantallas listadas existen y navegan entre si.
- Textos de UI en espanol.
- Se pueden crear y ver intentos persistidos localmente tras recargar.
- /history muestra fecha/hora e informacion basica de cada intento.
- /practice/write consume y renderiza la respuesta JSON del motor de correccion sin campos extra obligatorios.
