                                            PROGRAMACION WEB
                                    Pagina Web de una tienda de Cafe
Alumno: Nahuel Penayo
Comisión: B

Pasos para levantar el proyecto

1) Requisitos previos
*Node.js isntalado (https://nodejs.org/) 
*XAMPP instalado (https://www.apachefriends.org/) 

2) Activar XAMPP
*Abrir XAMPP
*Iniciar la opcion "Apache" y "MySQL"

3) Importar la base de datos
*Ingresar a phpMyAdmin (http://localhost/phpmyadmin)
*Hacer clic en la opcion "Importar"
*Selecciona el archivo "database.sql" que esta en la carpeta del proyecto
*Hacer clic en la opcion "Continuar"
Aclaracion: adjunte este archivo de base de datos, para que cree automaticamente la base de datos "tienda_cafe" con los usuarios de prueba

4) Instalar las dependencias
*Abrir una terminal en la carpeta del proyecto y ejecutar lo siguiente:
npm install

5) Compilar y ejecutar
npx tsc
node dist/server.js

6) ingresar al sitio
*Una vez iniciado el servidor, hacer click en el siguiente link:
http://localhost:5500

-Usuarios de prueba:
(Este es el rol de Administrador)
Usuario: admin
Contraseña: admin123
(Este es el rol de Usuario)
Usuario: nahuel
Contraseña: nahuel234


Estructura del proyecto
Pagina_Web_Penayo
1) public
    -index.html            Pagina principal
    -styles.css            Estilos del index.html
    -login.html            Login con roles
    -login.css             Estilos del login.html
    -admin.html            Panel de administrador (CRUD)
    -admin.css             Estilos del admin.html
    -panel-usuario.html    Panel usuario
    -panel.css             Estilos del panel-usuario.html
    
2) src
    -server.ts             Servidor principal (TypeScript)
3) dist                     
    -database.sql          Archivo que genera automaticamente la base de datos       
    -package.json
    -tsconfig.json
    -README.md            Explicacion de como levantar el proyecto

Tecnologias utilizadas en este proyecto
-Frontend: HTML5, CSS3, JavaScript
-Backend: Node.js, TypeScript, Express
-Base de datos: MySQL con XAMPP
