# Bytecs

**Autor:** Efren Patricio Galarza Chavez  
**Tema elegido:** Pagina de consultoria en tecnologia

## Descripción
Proyecto de desarrollo de aplicaciones web construido con **Angular 20** y **Tailwind CSS**.

## Estructura del Proyecto

A continuación se detalla la estructura principal de carpetas y archivos del proyecto:

```text
bytecs/
├── src/
│   ├── app/
│   │   ├── pages/             # Vistas de la aplicación (SPA)
│   │   │   ├── contacto/      # Componente y vista de la página "Contacto"
│   │   │   ├── home/          # Componente y vista de la página principal ("Inicio")
│   │   │   ├── nosotros/      # Componente y vista de la página "Sobre Nosotros"
│   │   │   └── portafolio/    # Componente y vista de "Portafolio" / Servicios
│   │   │
│   │   ├── app.routes.ts      # Configuración general de las rutas de la aplicación
│   │   ├── app.ts             # Lógica del componente y módulo principal (Raíz)
│   │   ├── app.html           # Estructura HTML del componente raíz (layout maestro)
│   │   └── app.css            # Estilos globales de la aplicación
│   │
│   └── index.html             # Archivo HTML de entrada de la aplicación
├── public/                    # Archivos públicos accesibles directamente
├── dist/                      # Carpeta generada automáticamente al construir el proyecto (build)
├── package.json               # Dependencias de npm y scripts automatizados del proyecto
├── tailwind.config.js / css   # Configuración de los estilos de Tailwind CSS (via PostCSS/Tailwind)
└── angular.json               # Definición y configuración completa del CLI de Angular
```

## Requisitos Previos

Para ejecutar y colaborar en este proyecto, necesitas tener instalados en tu entorno:
- [Node.js](https://nodejs.org/) (se recomienda versión LTS, p.ej. 18.x o 20.x+)
- [Angular CLI](https://github.com/angular/angular-cli) versión 20.3.0. Para instalarlo de manera global utiliza:
  ```bash
  npm install -g @angular/cli
  ```

## Comandos para levantar y utilizar el proyecto

### 1. Instalación de dependencias
La primera vez que clones este repositorio (o si hay nuevas librerías), debes instalar todas las dependencias necesarias:
```bash
npm install
```

### 2. Levantar el Servidor de Desarrollo
Para compilar en memoria e iniciar el servidor de desarrollo, ejecuta:
```bash
npm start
# o utilizar directamente el comando de Angular:
ng serve
```
Una vez que el servidor esté en ejecución, abre tu navegador web y visita [http://localhost:4200/](http://localhost:4200/). La plataforma soporta *Hot Reload*, por lo que recargará de manera automática si detecta cambios en los archivos fuente.

### 3. Construcción para Producción
Cuando la aplicación esté lista para enviarse a un entorno productivo (despliegue), ejecuta la compilación optimizada:
```bash
npm run build
# o utilizar directamente:
ng build
```
Esto construirá tu proyecto con el menor peso y mayor rendimiento posible, depositando los archivos generados y minimificados en el directorio `dist/`. Es esta carpeta la que se utiliza para alojar la web en servidores.
