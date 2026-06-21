# API de Gestión de Envíos

Este proyecto consiste en una API REST construida con Node.js y Express para la gestión y seguimiento de envíos. Utiliza MongoDB mediante Mongoose como sistema de persistencia de datos.

## Instalación y Ejecución

Para desplegar y ejecutar esta aplicación en un entorno local, siga los siguientes pasos:

### 1. Clonar el repositorio

```bash
git clone https://github.com/FranPCode/dba-actividad-semana-8
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Iniciar la aplicación en modo desarrollo

```bash
npm run dev
```

Una vez completados estos pasos, la API estará disponible en:

```text
http://localhost:3000
```

---

## Documentación de Rutas

El punto de entrada base para las rutas de envíos es:

```text
/envio
```

### 1. Crear un envío

- **Ruta:** `POST /envio`
- **Descripción:** Registra un nuevo envío en el sistema.

#### Cuerpo de la petición

```json
{
  "remitente": "daniel",
  "destinatario": "luis",
  "direccion": "av. campo verde b-400",
  "estado": "pendiente"
}
```

#### Campos

| Campo | Tipo | Requerido | Descripción |
|---------|---------|---------|---------|
| remitente | String | Sí | Nombre del remitente |
| destinatario | String | Sí | Nombre del destinatario. Debe ser diferente al remitente |
| direccion | String | Sí | Dirección de entrega |
| estado | String | Sí | Valores permitidos: `pendiente`, `en tránsito`, `entregado` |

---

### 2. Obtener envíos activos

- **Ruta:** `GET /envio/activos`
- **Descripción:** Recupera todos los envíos cuyo estado actual sea exactamente `"en tránsito"`.

#### Ejemplo

```http
GET http://localhost:3000/envio/activos
```

---

### 3. Buscar envío por ID

- **Ruta:** `GET /envio/:id`
- **Descripción:** Obtiene los detalles de un envío específico mediante su identificador único.

#### Ejemplo

```http
GET http://localhost:3000/envio/6850d9ab3c4f123456789abc
```

Si el documento no existe, la API devuelve un error gestionado.

---

### 4. Actualizar estado de un envío

- **Ruta:** `PATCH /envio/:id/estado`
- **Descripción:** Modifica únicamente el campo `estado` de un envío existente.

#### Cuerpo de la petición

```json
{
  "estado": "entregado"
}
```

#### Valores permitidos

- `pendiente`
- `en tránsito`
- `entregado`

#### Ejemplo

```http
PATCH http://localhost:3000/envio/6850d9ab3c4f123456789abc/estado
Content-Type: application/json

{
  "estado": "entregado"
}
```

---

## Pruebas de la API

Para facilitar las pruebas de los diferentes endpoints sin necesidad de herramientas externas, se incluye el archivo `api.http` en la raíz del repositorio.

### Requisitos

1. Instalar la extensión **REST Client** para Visual Studio Code.
2. Abrir el archivo `api.http`.
3. Hacer clic en **Send Request** sobre la consulta que se desea ejecutar.

---

## Ejemplos de Consultas

### Crear un envío

```http
POST http://localhost:3000/envio
Content-Type: application/json

{
  "remitente": "daniel",
  "destinatario": "luis",
  "direccion": "av. campo verde b-400",
  "estado": "entregado"
}
```

### Actualizar estado de un envío

```http
PATCH http://localhost:3000/envio/6a31fe864f8e193742a4e1bf/estado
Content-Type: application/json

{
  "estado": "pendiente"
}
```

### Obtener envíos activos

```http
GET http://localhost:3000/envio/activos
```

### Buscar envío por ID

```http
GET http://localhost:3000/envio/6a31fe864f8e193742a4e1bf
```

---

## Tecnologías Utilizadas

- Node.js
- Express
- MongoDB
- Mongoose
- REST Client (VS Code)