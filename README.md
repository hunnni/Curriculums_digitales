 ## Currículums Digitales

## 1. Descripción del proyecto

Currículums Digitales es una aplicación web que permite visualizar los currículums profesionales de los integrantes del equipo y administrar su información personal y profesional.

El sistema permite consultar perfiles públicamente y ofrece un panel de administración con autenticación JWT para modificar la información del usuario que inició sesión.

## 2. Tecnologías utilizadas

- **Backend:** PHP 8.2 y Laravel 12.77.
- **Base de datos:** MySQL 8.0.
- **Frontend:** HTML5, CSS3 y JavaScript.
- **Comunicación:** API REST mediante Fetch API y formato JSON.
- **Autenticación:** JWT mediante `tymon/jwt-auth`.
- **Contenedores:** Docker y Docker Compose.
- **Control de versiones:** Git y GitHub.

## 3. Estructura del proyecto

El proyecto está organizado de la siguiente manera:

- `app/Models/`: modelos y relaciones de la base de datos.
- `app/Http/Controllers/`: controladores que procesan las solicitudes.
- `routes/api.php`: definición de las rutas de la API REST.
- `database/migrations/`: estructura de las tablas.
- `database/seeders/`: datos iniciales de prueba.
- `public/frontend/`: archivos HTML, CSS y JavaScript de la interfaz.
- `Dockerfile`: configuración del contenedor de Laravel.
- `docker-compose.yml`: configuración de los servicios de la aplicación y la base de datos.

## 4. Modelo de datos

La base de datos `bd_curriculums` utiliza seis tablas principales:

- **users:** almacena las cuentas de usuario.
- **perfiles:** contiene la información general de cada currículum.
- **cursos:** registra los cursos aprobados.
- **habilidades:** almacena las habilidades de cada integrante.
- **experiencias:** registra la experiencia laboral.
- **proyectos:** contiene los proyectos realizados.

Cada usuario tiene un perfil asociado. A su vez, cada perfil puede tener varios cursos, habilidades, experiencias y proyectos.

## 5. Principales endpoints de la API REST

| Método | Endpoint | Función |
|---|---|---|
| POST | `/api/login` | Iniciar sesión y obtener JWT. |
| POST | `/api/logout` | Cerrar sesión e invalidar el token. |
| GET | `/api/me` | Obtener el usuario autenticado. |
| GET | `/api/perfiles` | Consultar todos los perfiles. |
| GET | `/api/perfiles/{id}` | Consultar un perfil específico. |
| PUT | `/api/perfiles/{id}` | Actualizar un perfil propio. |
| GET / POST | `/api/perfiles/{perfilId}/cursos` | Consultar y registrar cursos. |
| PUT / DELETE | `/api/cursos/{id}` | Actualizar y eliminar cursos. |

La API también contempla operaciones CRUD para habilidades, experiencias y proyectos.

## 6. Autenticación y seguridad

El sistema utiliza JSON Web Token (JWT) para autenticar a los usuarios.

Después de iniciar sesión, el backend genera un token que el frontend almacena en `localStorage`. Este token se envía en las solicitudes protegidas mediante el encabezado `Authorization: Bearer`.

Las rutas protegidas utilizan el middleware de autenticación. Además, el backend verifica que cada usuario solamente pueda modificar la información de su propio perfil y sus registros asociados.

- **401 Unauthorized:** solicitud sin autenticación válida.
- **403 Forbidden:** usuario autenticado que intenta modificar información de otro integrante.

Al cerrar sesión, el token se invalida y se elimina del almacenamiento local del navegador.

## 7. Instalación y ejecución con Docker

### Requisitos previos

- Docker Desktop instalado y en ejecución.
- Git instalado.

### Pasos para ejecutar el proyecto

**1. Clonar el repositorio**

```bash
git clone https://github.com/hunnni/Curriculums_digitales.git
cd Curriculums_digitales
```

**2. Crear el archivo de configuración**

Copiar `.env.example` y crear un archivo llamado `.env` en la raíz del proyecto.

En Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Configurar en `.env` las variables de conexión:

```env
APP_ENV=local
APP_DEBUG=true

DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=bd_curriculums
DB_USERNAME=root
DB_PASSWORD=root12345
```

El valor de `DB_PASSWORD` debe coincidir con el configurado en Docker Compose. Si se cambia, debe utilizarse el mismo valor en ambos archivos.

**3. Construir e iniciar los contenedores**

```bash
docker compose up -d --build
```

**4. Generar las claves de la aplicación y JWT**

```bash
docker compose exec app php artisan key:generate
docker compose exec app php artisan jwt:secret
```

**5. Crear las tablas y cargar los datos iniciales**

```bash
docker compose exec app php artisan migrate --seed
```

### Acceso al sistema

- **Aplicación web:** http://localhost:8000/frontend/
- **API REST:** http://localhost:8000/api

Para detener los contenedores:

```bash
docker compose stop
```

Para volver a iniciar los contenedores:

```bash
docker compose up -d
```

La base de datos utiliza un volumen persistente llamado `mysql_data`, por lo que los datos se conservan al detener o reiniciar los contenedores.

## 8. Usuarios de prueba

Las siguientes cuentas permiten acceder al sistema y probar las funcionalidades de administración. Son credenciales destinadas exclusivamente al entorno de demostración.

| Integrante | Correo electrónico | Contraseña |
|---|---|---|
| Ricardo Torrijos | ricardo@curriculums.test | 12345678 |
| Constanza Espinoza | constanza@curriculums.test | 12345678 |
| Fernanda Trigo | fernanda@curriculums.test | 12345678 |

## 9. Consideraciones

- Los perfiles pueden visualizarse públicamente sin iniciar sesión.
- Para modificar información es necesario autenticarse.
- Cada integrante puede administrar únicamente su propio currículum.
- Las contraseñas y claves reales de configuración no deben publicarse en el repositorio.
- El archivo `.env` no debe subirse a GitHub; se debe utilizar `.env.example` como referencia.