# Prompts - AJD

## Prompt 1 — Contexto del proyecto

```
Analiza la estructura del proyecto y resume sus funcionalidades y tecnología usada
```

---

## Prompt 2 — Implementación TDD de los nuevos endpoints

```
Necesito que implementes dos endpoints nuevos siguiendo TDD estricto (primero los tests en rojo, 
luego la implementación en verde):

1. GET /positions/:id/candidates — devuelve todos los candidatos en proceso para una posición, 
   con su nombre completo, la fase actual del proceso y la puntuación media de sus entrevistas.

2. PUT /candidates/:id/stage — actualiza la fase del proceso en la que se encuentra un candidato.
   Recibe en el body el applicationId y el nuevo currentInterviewStep.

Empieza escribiendo los tests, ejecútalos para confirmar que fallan, después escribe la 
implementación mínima para que pasen y haz commit en una rama llamada solucion-AJD.
```

---

## Prompt 3 — Verificación en local

```
Arranca el servidor backend y comprueba que los dos endpoints funcionan correctamente haciendo 
peticiones de prueba. Muéstrame también el resultado final de la suite de tests.
```
