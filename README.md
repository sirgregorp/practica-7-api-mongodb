# Práctica 7 - API de productos con MongoDB

> **Nota:** este repositorio se subió a GitHub después de la entrega porque, por un error, no se había publicado a tiempo. El código es el mismo de la entrega original.

Continuación de la Práctica 6. Quité el arreglo en memoria y ahora los productos se guardan en MongoDB (base de datos `tienda`, colección `productos`) usando Mongoose. Los datos ya no se pierden al reiniciar el servidor.

## Cómo ejecutar

1. Instalar dependencias:

```bash
npm install
```

2. Crear un archivo `.env` en la raíz (puedes copiar `.env.example`) con tu cadena de conexión:

```
MONGODB_URI=mongodb+srv://usuario:clave@cluster0.xxxxx.mongodb.net/tienda
PORT=3001
```

3. Iniciar el servidor:

```bash
npm run dev
```

El servidor corre en http://localhost:3001

## Endpoints

| Método | Ruta              | Acción                       |
|--------|-------------------|------------------------------|
| GET    | /productos        | Listar todos los productos   |
| GET    | /productos/:id    | Obtener un producto por _id  |
| POST   | /productos        | Crear un producto            |
| PUT    | /productos/:id    | Actualizar un producto       |
| DELETE | /productos/:id    | Eliminar un producto         |

El archivo `.env` no se sube a GitHub porque tiene la contraseña de la base de datos.

Las pruebas las hice con Thunder Client en VS Code.

Hecho por: Gregory Mota - 202010990
