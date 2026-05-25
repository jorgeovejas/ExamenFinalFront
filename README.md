# Examen final frontend Jorge Ovejas Ramos

## Principio:

- Instalar dependencias del proyecto:

npm install


- Ejecutar el proyecto:

npm run dev


# Explicacion del codigo

## Componentes:

- Paginador: Muestra las 3 primeras paginas y las 3 ultimas con un salto entre ellas. çtambien tenemos flechas para ir anterior/siguiente.

- NavigatorPages: Es el componente de la barra de arriba, la cual podremos ver con f12. Tiene los links de:
El hogar
Personajicos
Lugarcillos
Episodios

- CharacterChulangano: Es la tarjeta de los personajes y si hacemos click sobre ella, actua como link a /character/id (que lo explicare en rutas)

- Filters: Es la barra de filtros que es la que nos encontramos debajo de la NavigatorPages, en la que está la busqueda por nombre o filtrar por género o estado (vivo, muerto, unknow). De nuevo, como explicaba antes, si hacemos f12 y comprobamos, ese es el componente.



## Rutas

/  — Pagina principal, hace referencia page.tsx, gestiona los filtros y pagina actual. Hace la llamada a la API y reparte los datos a los componentes hijos.

/characters — es igual que la pagina principal con la misma logica y los mismos componeentes

/character/id — Son los detalles de un personnaje que nos pedia el enunciado. Ejemplo de Rick Sanchez:
(ID: 1
Estado: Alive
genero: Male
Especie: Human
Origen: Earth (C-137)
Location: Citadel of Ricks)

/locations - Vacio

/episodes - Vacio


## CSS

CSS basado en en otros proyectos/Repasos de la asignatura.
