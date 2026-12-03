---
title: Un sistema de tokens para cada tema y pantalla
client: Banco Sabadell
system: Galatea
order: 2
summary: Cómo tokenicé Galatea, el sistema de diseño de Banco Sabadell, para modo claro y oscuro en cuatro breakpoints, configuré su token engine y documenté sus Foundations para que diseño y desarrollo compartan un mismo lenguaje.
role: Arquitecto de tokens, configuración del token engine y autor de la documentación de Foundations
team: "Sngular: Elliot Ackland e Irene Vega (Product & Design Systems Experts), Jon Rojí (Front-End Lead), con el equipo de Galatea de Banco Sabadell"
scope: Foundations, librerías de Figma, componentes y documentación
stack: Figma, Style Dictionary, de JSON a CSS
reference:
  label: Caso de éxito de Sngular
  url: https://www.sngular.com/es/casos-de-exito/17/innovacion-en-la-gestion-del-diseno-y-la-coherencia
cover: /images/sabadell-tokens.webp
coverAlt: Páginas de la documentación de tokens de Galatea con los tres niveles de tokens y el token engine de Style Dictionary.
---

## El reto

Galatea nació en 2020 para unificar el diseño en Banco Sabadell, el cuarto banco de España, y creció más rápido que su estructura. Cuando llegué, destacaban tres problemas:

- **Incoherencia.** Las mismas decisiones visuales se aplicaban de formas distintas en todo el sistema.
- **Sin margen para escalar.** La estructura no podía absorber nuevos temas, tamaños de pantalla o productos sin rehacer trabajo.
- **Accesibilidad.** Varias combinaciones de color no cumplían los ratios de contraste.

El detonante fue un cambio en la organización de Galatea, de un modelo atómico (botones, inputs) a uno basado en la función. Eso dejó a la vista una conexión débil entre diseño y desarrollo, sobre todo en nomenclatura y organización, y una estructura de librerías difícil de escalar.

## Mi rol

| Qué | Mi parte |
| --- | --- |
| Arquitectura de tokens: niveles, nomenclatura, modos | Responsable |
| Token engine (Style Dictionary) | Responsable |
| Documentación de Foundations | Responsable |
| Reestructuración en cuatro librerías | Decisión conjunta, basada en experiencia previa con sistemas de diseño |
| Componentes y su documentación | Con el equipo |
| Modelo de gobernanza y contribución | Colaboración |
| Plugin de validación | Desarrollado por un developer del equipo |

## La arquitectura de tokens

Organicé los tokens de Galatea en tres niveles, y solo los dos superiores se consumen.

<figure class="diagram">
  <img src="/images/sabadell-diagram.webp" alt="Diagrama: los tokens base de nivel 1 no los consumen ni diseño ni código. Los tokens semánticos de nivel 2 resuelven el modo claro y oscuro en cuatro breakpoints. Los tokens de componente de nivel 3 cubren excepciones. Los tokens publicados pasan de JSON a CSS mediante un token engine de Style Dictionary y llegan a los componentes en producción." loading="lazy" />
  <figcaption>Los tres niveles de tokens de Galatea y el token engine (diagrama en inglés).</figcaption>
</figure>

**El nivel 1, base,** contiene los valores en bruto. Galatea los define, pero no los entrega a diseño ni a desarrollo: los componentes nunca se estilan directamente con un color o un valor tipográfico base.

**El nivel 2, semántico,** es donde viven las decisiones. Un nombre como `gamma-light-color-action-background-selected` dice para qué sirve el color, no cómo se ve (`gamma` es el namespace del sistema de diseño). Aquí se resuelven el modo claro y oscuro y los cuatro breakpoints (móvil, tablet, escritorio y pantalla ancha), así que un cambio de tema o de pantalla llega a todos los componentes sin rediseño ni trabajo de desarrollo.

**El nivel 3, de componente,** solo se usa cuando un componente necesita una excepción que un token semántico no puede expresar. Así esas excepciones quedan a la vista, en lugar de esconderse como overrides.

Configuré el token engine con Style Dictionary: toma los tokens en JSON y genera el CSS que desarrollo consume directamente. Los tokens son agnósticos de plataforma, así que los equipos de React, Vue y Angular pueden usarlos por igual.

> "Conseguimos que el sistema fuera realmente agnóstico en cuanto a plataformas."

Citado en el [artículo de Sngular sobre el proyecto](https://www.sngular.com/es/insights/367/banco-sabadell-potencia-su-sistema-de-diseno-galatea-con-una-optimizacion-exhaustiva-y-un-innovador-sistema-de-validacion).

## Documentación de Foundations

Escribí las Foundations para que el equipo de diseño entienda el razonamiento, no solo los valores. Cada nivel de tokens se explica con su ventaja y su inconveniente, para que los equipos sepan cuándo está justificado un token de componente y cuándo solo añade mantenimiento.

La documentación también cubre:

- **Elevación:** cuatro niveles (flat, raised, floating, hovering) como tokens de superficie, con pautas para elegir uno según dónde está el componente y cuánta atención necesita.
- **Reglas de documentación de componentes:** una descripción y etiquetas de búsqueda en cada component set, un enlace a su documentación y la opción "Simplify all instances" activada para que nadie sobrescriba el auto layout o el color.
- **Guías paso a paso,** como cambiar la librería de Foundations de un archivo por otra.

<figure>
  <img src="/images/sabadell-foundations.webp" alt="Documentación de Foundations de Galatea: niveles de elevación, reglas de documentación de componentes y una guía para cambiar la librería de Foundations." loading="lazy" />
  <figcaption>Documentación de Foundations: elevación, reglas de documentación de componentes y guía para cambiar de librería.</figcaption>
</figure>

## Librerías y gobernanza

Entre todo el equipo dividimos la librería original de Galatea en cuatro: Assets, Core Components, Foundations y Pages & Templates. Las Foundations están en su propia librería, así que un archivo puede cambiar a otro juego de Foundations sin tocar sus componentes. Todas las librerías se reconectaron a la nueva estructura.

El sistema se mantiene sano gracias a un modelo de gobernanza con roles claros, en el que trabajé con el equipo. Un equipo central de mantenimiento se encarga de la construcción y el QA, los DS Heroes de los equipos de producto difunden las buenas prácticas y los DS Users aportan peticiones. Un equipo satélite suma experiencia cuando hace falta, y un foro estratégico con responsables de diseño, desarrollo, marca y arquitectura marca la dirección. Las contribuciones siguen cinco pasos: conversación, evaluación, colaboración, revisión y publicación.

Un plugin de validación, desarrollado por un developer del equipo, compara los componentes y estilos de un diseño con las librerías oficiales, le da un porcentaje de adherencia y señala los elementos desvinculados o hechos a medida. La adopción universal del plugin es ahora un KPI.

<figure>
  <img src="/images/sabadell-governance.webp" alt="Diapositivas de gobernanza de Galatea: equipo de mantenimiento, DS Heroes y DS Users, equipo satélite y foro estratégico, el proceso de contribución en cinco pasos, el trabajo en branches y las directrices de buenas prácticas." loading="lazy" />
  <figcaption>El modelo de gobernanza, el proceso de contribución y las formas de trabajo.</figcaption>
</figure>

## Resultado

Galatea tiene ahora una sola estructura de tokens para modo claro y oscuro en cuatro breakpoints. Desarrollo consume CSS generado en lugar de copiar valores, así que un cambio de diseño llega al código sin rediseños ni retrabajo. Las combinaciones de color se definen en el nivel semántico, donde el contraste se comprueba una vez y se aplica en todas partes.

El caso de éxito publicado por Sngular recoge más coherencia visual y funcional, más autonomía para los equipos de diseño y menos revisiones manuales para el equipo central de Galatea. El banco proyectó ahorros significativos a partir de 2024, y la deuda de diseño en las fases posteriores de desarrollo se mantiene al mínimo.
