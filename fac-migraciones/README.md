# Requisitos Previos

    Node.js y npm instalados en tu sistema.
    MongoDB instalado y en funcionamiento.
    Acceso a la ubicación del proyecto en tu sistema.

## Configuración

### 1. Instalación de Dependencias

    Asegúrate de estar en la carpeta raíz del proyecto y ejecuta el siguiente comando para instalar todas las dependencias necesarias:

`npm install`

### 2.Variables de Entorno

    Crea un archivo .env en la raíz del proyecto y define las siguientes variables de entorno:

```
DATABASE_FULL_URL=mongodb://localhost:27017/nombre-de-la-base-de-datos

DATABASE_URL=mongodb://localhost:27017

DATABASE_NAME=nombre-de-la-base-de-datos
```

# Uso

## 1. Ejecutar la Aplicación

    Para crear las migraciones y seeders, ejecuta el siguiente comando:

`node src/start`

✅ Listo una vez ejecutado el comando, se debieron crear las migraciones y seeders del proyecto fac satisfactoriamente

Lista de Productos
producttypes

Lista de Rubros
projectentries

Lista de Líneas de Investigación
invlines

Lista de Programas de Investigación
invprograms

Lista de Programas de Sub-Programas de Investigación
invsubprograms

Lista de Encargados
invendorsers

Lista de Tipos de Investigación
invtypes

Lista de Categorías
groupcategories

Lista de Rol-Funcion
invteampersonpositions

Listado de centros de investigación
invcenters

LISTADO DE PROYECTOS
proyectos
