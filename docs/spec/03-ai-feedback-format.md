# AI Feedback Output Format (Writing Correction)

## Proposito
Definir el formato JSON exacto devuelto por el motor de correccion de escritura para /practice/write.

## Reglas generales
- Respuesta estrictamente en JSON valido.
- Sin texto fuera del JSON.
- Todas las claves son obligatorias.
- `explanation_es` debe estar en espanol.

## Esquema exacto
```json
{
  "corrected_version_en": "string",
  "explanation_es": ["string"],
  "alternatives_en": ["string"],
  "rubric_scores": {
    "clarity": 0,
    "teacher_tone": 0,
    "tango_accuracy": 0,
    "grammar": 0,
    "brevity": 0
  },
  "glossary_suggestions": [
    {
      "used": "string",
      "preferred": "string",
      "note_es": "string"
    }
  ]
}
```

## Restricciones por campo
- corrected_version_en: frase/parrafo corregido en ingles.
- explanation_es: lista de razones claras en espanol (1..N).
- alternatives_en: alternativas validas en ingles (0..N).
- rubric_scores: puntajes enteros de 0 a 5 en cada dimension.
- glossary_suggestions: 0..N objetos termino-a-termino.
  - used: termino usado por el docente.
  - preferred: termino recomendado en contexto de clase de tango.
  - note_es: explicacion breve en espanol.

## Validacion minima
- `rubric_scores.*` debe ser integer entre 0 y 5.
- Arrays deben existir aunque esten vacios.
- No permitir claves adicionales en el objeto raiz.

## Ejemplo valido
```json
{
  "corrected_version_en": "Step back with your right foot and keep your axis stable.",
  "explanation_es": [
    "Se corrigio el orden de palabras para sonar natural en una instruccion de clase.",
    "Se ajusto el verbo para dar una indicacion clara al estudiante."
  ],
  "alternatives_en": [
    "Take a step back with your right foot and maintain your balance.",
    "Move your right foot backward and keep a steady axis."
  ],
  "rubric_scores": {
    "clarity": 5,
    "teacher_tone": 5,
    "tango_accuracy": 4,
    "grammar": 5,
    "brevity": 4
  },
  "glossary_suggestions": [
    {
      "used": "balance",
      "preferred": "axis",
      "note_es": "En tango, 'axis' suele ser mas preciso para indicar control postural."
    }
  ]
}
```
