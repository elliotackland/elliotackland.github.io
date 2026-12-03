---
title: Dos productos, un sistema de diseño
client: CrowdFarming
system: Oliva DS
order: 1
summary: Cómo reconstruí el sistema de diseño de CrowdFarming desde la capa de tokens, para que una web pública y un back office con mucha densidad de datos compartieran una sola librería de componentes sin bifurcarla.
role: Diseñador del sistema de diseño, responsable de la capa semántica de tokens multimarca y de la librería de componentes en Figma
team: 2 ingenieros frontend (CrowdFarming), 1 ingeniero frontend (Sngular), 1 responsable del sistema y de la gobernanza, y yo
scope: Web pública y back office
stack: Librerías de Figma, Style Dictionary, GitHub, CSS custom properties
cover: /images/crowdfarming-tokens.webp
coverAlt: "Páginas de la documentación de tokens de Oliva: de base a semántico, anatomía del nombre de color semántico, tipografía fluida entre breakpoints y tokens de espaciado de página."
---

## El reto

Oliva, el sistema de diseño de CrowdFarming, había crecido junto al producto y ya no servía para lo que venía: más de una marca y más de un contexto. La web pública y el back office tienen necesidades muy distintas. Una vende al consumidor; el otro es una herramienta de trabajo densa, llena de tablas y datos.

La restricción importaba tanto como el objetivo. La reconstrucción no podía frenar las entregas y tenía que conservar el conocimiento que ya tenía el sistema anterior, en lugar de empezar de cero.

## Mi rol

Fui responsable de principio a fin de dos piezas: la **capa semántica de tokens multimarca** y la **librería de componentes en Figma**. La auditoría, los principios de diseño, el flujo de trabajo y el modelo de contribución los definimos con el equipo. La gobernanza la lideró el responsable del sistema, y Sngular construyó el token engine a partir de mi estructura de tokens.

## Descubrimiento: ¿core o local?

Antes de construir nada, auditamos las foundations y las librerías de componentes de la web pública y del back office. La pregunta para cada componente era sencilla: ¿es **core**, compartido por todos los productos y propiedad del sistema, o **local**, específico de un producto y propiedad de ese equipo?

Esa división decidió qué entraba en la reconstrucción. Los componentes en uso se quedaron; los "snowflakes" puntuales se integraron en un patrón core o se quedaron como locales. Así el nuevo sistema fue pequeño y honesto con lo que de verdad tenía que soportar.

<figure>
  <img src="/images/crowdfarming-governance.webp" alt="Diapositivas de Oliva: la arquitectura de librerías (Foundations, componentes core, componentes adicionales y brand assets), el flujo de trabajo del sistema, el flujo de contribución y el modelo de gobernanza híbrido con responsables de diseño y desarrollo." loading="lazy" />
  <figcaption>Arquitectura de librerías, flujo de trabajo, flujo de contribución y modelo de gobernanza híbrido.</figcaption>
</figure>

## La decisión clave: una densidad que escala con la pantalla

La decisión de la que estoy más orgulloso es la propia estructura de tokens. La densidad no es un juego fijo de valores ni un interruptor aparte: escala con el tamaño de pantalla en cuatro breakpoints, móvil, tablet, escritorio y pantalla ancha. Los dos productos son las dos marcas del sistema, y cada uno resuelve su propio espaciado y tamaño en cada breakpoint dentro de la capa semántica.

<figure class="diagram">
  <img src="/images/crowdfarming-diagram.webp" alt="Diagrama: los tokens base alimentan los tokens semánticos, que alimentan los tokens de componente. Cada producto tiene su propia librería de Foundations, que se intercambia para cambiar de tema, y el breakpoint, que forma parte del nombre de cada token, fija la densidad. Los mismos componentes escalan en móvil, tablet, escritorio y pantalla ancha." loading="lazy" />
  <figcaption>La arquitectura de tokens de Oliva: tres niveles, una librería de Foundations por producto (diagrama en inglés).</figcaption>
</figure>

Los tokens base contienen las opciones en bruto y no se publican: el equipo de diseño nunca los elige directamente, solo a través de la capa semántica en Foundations. Los tokens semánticos nombran la intención (superficie, texto, espaciado). Los componentes solo leen tokens semánticos y de componente, así que nunca necesitan saber en qué producto o tamaño de pantalla están.

Esto fue antes de que Figma admitiera varios modos. Cada producto tenía su propia librería de Foundations con los mismos nombres de token, así que cambiar de tema consistía en intercambiar la librería de Foundations: todos los componentes, conectados a esos nombres, se actualizaban a la vez. Los breakpoints forman parte del propio nombre del token.

Eso es lo que permite la mayor densidad que necesita el back office, con tantos datos, sin un segundo juego de componentes compactos. Los mismos componentes, los mismos nombres, una sola librería que mantener y ninguna bifurcación que se desincronice.

### Un nombre que lleva su contexto

Cada token semántico se lee de izquierda a derecha, del contexto al estado, para que cualquiera sepa dónde va y qué hace:

<p class="anatomy">olivads-light-color-action-content-primary-default<br />namespace · theme · category · role · type · variant · state</p>

El namespace separa los dos productos (`olivads` y `olivabackds`), y los tokens de espaciado y tipografía llevan el breakpoint en el nombre, como en `olivads-desktop-space-page-padding-md`. Un valor base como `base-color-blue-450` solo se alcanza a través de un nombre así.

## De Figma al código

Figma sigue siendo la fuente de verdad y el camino al código está automatizado, así que un cambio de token en diseño llega a los dos productos sin que nadie tenga que volver a escribir un valor.

1. Los tokens se definen en Figma, en una librería de Foundations por producto, con niveles base, semántico y de componente y el breakpoint en cada nombre.
2. Se exportan a JSON y se versionan en GitHub.
3. Style Dictionary los transforma en CSS custom properties, una salida por producto.
4. Los componentes en código consumen esas variables, así que nunca contienen valores fijos.

## Reconstruir la librería de Figma

Reconstruí la librería sobre la nueva estructura de tokens con dos reglas: QA primero y solo tokens semánticos. Los tokens base ni siquiera se publican para el equipo de diseño, así que ningún componente puede usar un color o un valor base directamente. Intercambiar la librería de Foundations en Figma cambia el tema de todos los componentes a la vez, igual que cambiar el CSS en código.

La reconstrucción estuvo abierta a todo el equipo de diseño, no se hizo a puerta cerrada. El equipo podía seguirla, probar los componentes a medida que llegaban y dar feedback a través del flujo que habíamos acordado. Cada token semántico está documentado en Foundations con su nombre, valor, muestra y nota de uso, por breakpoint.

<figure>
  <img src="/images/crowdfarming-components.webp" alt="La sticker sheet de componentes de Oliva en Figma: botones, grupos de botones, segmented controls, chips, enlaces, alertas, etiquetas e inputs de formulario." loading="lazy" />
  <figcaption>La sticker sheet de componentes: ejemplos listos para pegar en los diseños.</figcaption>
</figure>

<figure>
  <img src="/images/crowdfarming-foundations.webp" alt="Documentación de Foundations en Figma: color semántico por rol, tipografía para móvil y tokens de padding y gap de página." loading="lazy" />
  <figcaption>Foundations en Figma: color semántico, tipografía y espaciado para móvil.</figcaption>
</figure>

## Resultado

CrowdFarming ahora entrega más rápido y con más coherencia en los dos productos. Una sola librería de componentes sirve a la web pública y al back office, y un cambio hecho una vez en la capa de tokens llega a ambos.

Un sistema de tokens así de estructurado es también lo que hace fiable el diseño y la generación de código asistidos por IA: un modelo solo puede usar bien un sistema de diseño si sus decisiones están nombradas, organizadas por capas y son legibles por máquinas. Ahí empieza mi trabajo actual en sistemas de diseño agénticos.
