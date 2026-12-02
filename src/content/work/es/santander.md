---
title: Un sistema de diseño, seis mercados, un Core compartido
client: Banco Santander
system: Flame
order: 3
summary: Cómo ayudé al equipo global de Flame de Santander a integrar a los equipos locales en un modelo de gobernanza federado, para que pudieran contribuir a un catálogo común de componentes sin perder la marca.
role: Miembro del equipo global de Flame DS, centrado en gobernanza, librerías de Figma, paquetes de tokens y documentación
team: Equipo global de Flame DS, con los equipos locales de diseño y desarrollo de cada mercado
scope: Gobernanza, catálogo de componentes Core, tokens y documentación
stack: Figma, Style Dictionary, GitHub, Frontify, Storybook
period: De 2021 a 2024
cover: /images/santander-site.webp
coverAlt: La web de Flame Design Ecosystem, la plataforma de diseño unificada de Santander.
---

## El reto

Como parte del equipo global de Flame, el reto era hacer Flame más accesible, coherente, simple y usable, para que tanto los equipos globales como los locales pudieran trabajar de forma eficaz sin perder la identidad de la marca Santander.

Lo más difícil era organizativo. Cada equipo local tenía sus propias necesidades y su propio ritmo. Había que llevarlos a una forma de trabajar compartida, en la que contribuyeran diseño, código y documentación al sistema en lugar de construir al margen de él.

## Gobernanza federada

Mi principal aportación fue definir e implantar un modelo de gobernanza que permitiera a los equipos locales contribuir a un catálogo común de componentes Core.

<figure class="diagram">
  <img src="/images/santander-diagram.webp" alt="Diagrama: el equipo global de Flame DS cuida y hace evolucionar el catálogo Core de componentes, tokens y guías. Los equipos de España, Argentina, Reino Unido, Portugal, Brasil y Polonia contribuyen diseño, código y documentación, y reciben librerías, tokens y guías." loading="lazy" />
  <figcaption>La gobernanza federada de Flame: un Core, seis mercados (diagrama en inglés).</figcaption>
</figure>

El equipo global cuida el Core; los equipos locales lo consumen y lo alimentan con diseño, código y documentación. Para que funcionara en el día a día, di soporte a los equipos de cada mercado y organicé reuniones periódicas con ellos para acordar la evolución del sistema. Las decisiones sobre esa evolución se tomaban junto con los mercados, no se imponían.

## Tokens: un lenguaje, dos paquetes

Colaboré en la creación de patrones de nivel semántico y en la nomenclatura de los tokens de tipografía, color y elevación, para que todos los mercados describieran las decisiones de diseño de la misma forma.

También me encargaba de generar y distribuir los paquetes de tokens desde el repositorio de GitHub de Flame con Style Dictionary:

- **Web:** CSS custom properties.
- **Móvil:** JSON plano para las apps.

Cada actualización de los tokens llegaba a todos los mercados a través de los mismos paquetes, en lugar de copiarse a mano en cada producto local.

## Librerías, documentación y calidad

- **Librerías de Figma:** analicé, creé y distribuí librerías de componentes para los equipos de todos los mercados.
- **Documentación en Frontify:** escribí guías sobre los procesos de contribución y el uso de cada componente.
- **Calidad en código:** hice de enlace entre los equipos de desarrollo y el sistema de diseño, revisando que los componentes en Storybook se ajustaran al sistema.
- **Comunicación:** creé una newsletter interna mensual con todas las novedades de Flame, para que ningún mercado se perdiera un cambio.
- **Formas de trabajo:** optimicé flujos y metodologías para facilitar la adopción del sistema.

<figure>
  <img src="/images/santander-buttons.webp" alt="Variantes y estados del botón de Flame: primario, secundario, terciario, foco, deshabilitado y botones de icono." loading="lazy" />
  <figcaption>Variantes y estados del botón en la librería de Figma de Flame.</figcaption>
</figure>

<figure>
  <img src="/images/santander-icons.webp" alt="Páginas de documentación de Flame: cómo crear iconos de color, la paleta de los iconos, tipos de luz y posiciones de los badges." loading="lazy" />
  <figcaption>Ejemplo de documentación: la guía para crear iconos de color.</figcaption>
</figure>

## Resultado

Durante tres años, seis mercados trabajaron con un mismo catálogo Core, un mismo lenguaje de tokens y un mismo conjunto de paquetes. El modelo federado dio a los equipos locales una vía clara para contribuir diseño, código y documentación, y la newsletter mensual y las reuniones periódicas con los mercados mantuvieron a todos alineados sobre la evolución de Flame.
