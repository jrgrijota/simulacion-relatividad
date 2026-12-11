# Relatividad especial: lo que se mide

Simulación para **2.º de Bachillerato (Física)**, de [simulaciencia.es](https://simulaciencia.es). Cuatro modos, uno por sesión, con la misma pantalla: el modelo a la izquierda, una gráfica a escala, «La cuenta» y «Vota y comprueba». Todo lo que se vota está tapado hasta que la clase vota.

- **¿La luz suma?**: la carrera de destellos de Michelson y Morley (lo esperado con éter frente a lo medido), los dos postulados, el reloj de luz con el triángulo de Pitágoras y el corazón tapado, y las franjas de 1887 sin exagerar.
- **Muones**: 100 muones con vidas sorteadas, marcas v · τ y γ · v · τ, el mismo recuento en el sistema de la Tierra (vida media dilatada) y en el del muón (atmósfera contraída), y «¿Quién mide qué?».
- **Energía**: un tubo acelerador de 1 kV a 1000 MV para electrones y protones, curvas clásica y relativista de la velocidad y las tres energías. La masa no cambia.
- **¿A la vez? Gemelos**: relatividad de la simultaneidad con un destello desde el centro de una nave, y el viaje de ida y vuelta a 0,8 · c con diagrama espacio-tiempo en tres sistemas.

En pantalla siempre se dice «medido en» un sistema, nunca «visto desde»: lo que aparece es lo que miden relojes sincronizados y colocados en cada suceso.

## Enlace del docente

El botón del enlace copia la dirección con el estado actual. Parámetros:

- Comunes: `modo` (`luz`, `muones`, `energia`, `gemelos`), `ver` (votaciones ya destapadas, unidas por guion: `destellos`, `corazon`, `muones`, `electron`, `avez`, `gemelos`), `vel` (`0.4`, `1`, `2.5`).
- `luz`: `paso` (`carrera`, `post`, `reloj`, `franjas`), `v`, `med=nave`, `eter`, `giro=90`, `hip=real`.
- `muones`: `h` (2, 5, 10, 15), `v`, `rel=0`, `sis=muon`.
- `energia`: `part=p`, `dv` (voltios), `coc=1`.
- `gemelos`: `paso=gemelos`, `v`, `med=nave`, `tau`, `sis` (`tierra`, `ida`, `vuelta`), `lin=0`, `luz=1`.

Ejemplos: `?modo=luz&paso=reloj&v=0.8`, `?modo=muones&h=15&ver=muones`, `?modo=energia&part=p&dv=500000000`, `?modo=gemelos&paso=gemelos&ver=gemelos&sis=ida`.

## Teclado

← → cambian la velocidad o avanzan (con Mayús, de diez en diez) · Espacio, seguir o pausa · P, un paso · R, volver al principio · D, destapar o volver a tapar · G, girar el aparato · Esc cierra la gráfica ampliada.

## Archivos

- `index.html`, `css/relatividad.css`
- `js/base.js`: utilidades, dibujo, votaciones y armazón común. `js/luz.js`, `js/muones.js`, `js/energia.js`, `js/gemelos.js`: un archivo por modo. `js/arranque.js`: parámetros, eventos y bucle.
- `js/sello.js`, `js/estadisticas.js`: comunes a todas las simulaciones.

Sin dependencias ni compilación: basta abrir `index.html`. De momento solo en español.

## Licencia

Código: MIT (`LICENSE`). Contenidos didácticos: ver `LICENSE-CONTENT.md`.
