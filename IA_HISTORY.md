# IA_HISTORY.md — Registro de Uso de IA

**Alumno/a:** Santiago Silva
**Fecha:** 23/04/2026

---

> **Instrucciones:** Documentar los 2 prompts más importantes que usaste durante el examen.
> Completar **todas** las secciones con criterio propio. No se trata de copiar lo que generó la IA — se evalúa tu capacidad de analizar, detectar errores y tomar decisiones técnicas fundamentadas.
>
> **Mínimo por sección de análisis: 3 oraciones.** Respuestas de una línea no se consideran válidas.

---

> **Ejemplo de análisis insuficiente** ❌
> _"La IA generó el código y funcionó bien."_
>
> **Ejemplo de análisis aceptable** ✅
> _"La IA reemplazó los `<div>` por etiquetas semánticas, pero usó `<section>` para la navegación en lugar de `<nav>`. Lo detecté al revisar la estructura en DevTools. Técnicamente es incorrecto porque `<nav>` tiene un rol ARIA implícito que `<section>` no tiene, así que lo corregí manualmente."_

---

## Prompt 1

### Momento del proceso

```
<!--
  Estaba intentando hacer el CSS mas lindo o ver si lo que hice lo hice bien
-->
```

### Lo que le pedí a la IA

```
Definir layout macro con grid-template-areas para header, main y footer.

Usar display: flex para la barra de navegación y las etiquetas de habilidades (.tags).

Eliminar los estilos inline y el bloque <style> del HTML.
```

### Análisis del resultado obtenido

```
<!--
  Los hizo pero no lo hizo bien, le costó tener consistencia y coherencia en lo que me decia.
  Al momento de ver el codigo se olvidaba de cosas o hacia errores que ya habia mejorado.
  Me preguntó muchas veces lo mismo.
-->
```

### Qué debí corregir manualmente y por qué

```
<!--
  Agregué el nombre de cosas que se olvidó.
  Arreglé los colores que confundió.
  Cambie nombres de clases o id que habia cambiado.
-->
```

---

## Prompt 2

### Momento del proceso

```
<!--
  En el momento de hacer el JS, lo hice y le pedí que haga uno porque me quedé trabado
-->
```

### Lo que le pedí a la IA

```
con este html y este css segui estas reglas para crear un archivo .js: JavaScript (crear script.js)



El archivo se vincula desde el HTML con <script src="script.js"></script>. Verificar resultados en DevTools → Console.

Variables:

Declarar las stats del personaje (name, characterClass, level, health, mana, attack, defense) usando const o let según corresponda. Nunca usar var.

Funciones a implementar:

FunciónTipoQué debe hacercalculateDamage(attack, defense)DeclaradaRetornar la diferencia entre ataque y defensa. Si el resultado es negativo, retornar 0.

• attack: valor numérico de ataque del personaje.

• defense: valor numérico de defensa del enemigo.isAlive(health)Arrow functionRetornar true solo si health es estrictamente mayor a 0. Valores negativos también retornan false.

• health: puntos de vida actuales del personaje.canCastSpell(currentMana, spellCost, isStunned)Arrow functionRetornar true solo si hay mana suficiente y el personaje no está aturdido.

• currentMana: mana disponible actualmente.

• spellCost: costo en mana del hechizo a lanzar.

• isStunned: booleano que indica si el personaje está aturdido.getPresentation(name, characterClass, level)DeclaradaRetornar un string con el formato exacto: 'Nombre — Clase (Nivel N)'.

Ej: 'Zara Darkbane — Hechicera (Nivel 7)'

• name: nombre del personaje.

• characterClass: clase del personaje (guerrero, mago, etc.).

• level: nivel actual del personaje.

Resultados:

Llamar a cada función con los valores declarados y mostrar cada resultado con console.log.

Buenas prácticas obligatorias:

Nombres descriptivos (no x, a, temp).

Sin var.

Sin números mágicos: usar las constantes declaradas como argumentos, no valores sueltos.
```

### Análisis del resultado obtenido

```
<!--
  La ia lo resolvió pero al momento de usarlo no hacia nada.
  Le comenté que no funciona e hizo otra cosa.
  Siempre que le decia que no funciona iba alejandose mas de lo que le pedí.
-->
```

### Qué debí corregir manualmente y por qué

```
<!--
  Tube que cambiar muchos "var" por "let".
  Declaró cosas que no usó, las tuve que sacar.
  Los console.log los habia hecho en frances, no se porqué.
```

---

## Reflexión final

```
<!--
  La ia resolvió en parte las cosas, si le pido algo espesifico si lo hace con coherencia pero si le pido elgo mas grande se pierde.
  No hubo nada grande que no tuve que tocar, siempre hacia algo sin coherencia.
  Le pediria las cosas con un prompt mas detallado, no solo hablando o mostrando cosas, sinó en donde pueda ser mas espesifico.
-->
```
