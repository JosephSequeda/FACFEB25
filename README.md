# README

# Guía para correr el proyecto con Docker

Este proyecto utiliza Docker para facilitar su configuración y ejecución. A continuación, te proporcionamos los pasos para ejecutar el proyecto en tu máquina local.

## Requisitos previos

1. **Docker**: Asegúrate de tener Docker instalado en tu máquina. Si no lo tienes, puedes descargarlo e instalarlo desde [Docker](https://www.docker.com/products/docker-desktop).
   
2. **Docker Compose**: Docker Compose también debe estar instalado. Si no lo tienes, puedes instalarlo siguiendo las instrucciones en [Docker Compose](https://docs.docker.com/compose/install/).

## Pasos para ejecutar el proyecto

Sigue estos pasos para clonar el repositorio y correr el proyecto usando Docker:

### 1. Clonar el repositorio

Primero, clona el repositorio en tu máquina local usando Git:

```bash
git clone https://github.com/JosephSequeda/FACFEB25.git

```

### 2. Navegar al directorio del proyecto

Después de clonar el repositorio, navega al directorio del proyecto:

```bash
cd facfeb25
```

### 3. Levantar los contenedores con Docker Compose

Ahora, utiliza Docker Compose para levantar los contenedores del proyecto. En el directorio raíz del proyecto, ejecuta el siguiente comando:

```bash
docker-compose up -d
```


### 4. Acceder a la aplicación

Una vez que Docker haya iniciado los contenedores, puedes acceder a la aplicación desde tu navegador. Abre tu navegador y visita la siguiente dirección:

```bash
http://127.0.0.1:4200/
```



### Como detengo los contenedores?

Para detener los contenedores, ejecuta el siguiente comando en el directorio del proyecto:

```bash
docker-compose down
```
Esto apagará y eliminará los contenedores, pero dejará los volúmenes y redes de Docker intactos.


O si utilizas docker desktop desde el panel de contenedores los puedes detener.

### Problemas comunes

Si encuentras algún error al ejecutar:

```bash
docker-compose up -d
```
asegúrate de tener Docker y Docker Compose correctamente instalados.


Si la dirección:

```bash
http://127.0.0.1:4200/
```

no carga, verifica que los contenedores estén corriendo con el comando:

```bash
docker ps
```
