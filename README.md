# 🎨 Tablero Interactivo en Tiempo Real (Spring Boot + P5.js)

Este proyecto implementa un **tablero colaborativo** donde múltiples usuarios pueden dibujar simultáneamente en un mismo lienzo compartido. Cada usuario inicia con un color aleatorio y todos los trazos se sincronizan entre los clientes en tiempo real mediante solicitudes periódicas (polling).

---

## Tecnologías utilizadas

### Backend
- **Java 17**
- **Spring Boot 3.5.6**
- **Maven**
- **Spring Web**
- **Lombok**
- **DevTools**

### Frontend
- **HTML5**
- **CSS3**
- **JavaScript (ES6)**
- **p5.js** (para renderizado gráfico interactivo)

---

## 📂 Estructura del proyecto

```
tablero/
├── src/
│   ├── main/
│   │   ├── java/com/sebastian/tablero/
│   │   │   ├── TableroApplication.java
│   │   │   ├── controller/BoardController.java
│   │   │   ├── model/Stroke.java
│   │   │   └── service/BoardService.java
│   │   └── resources/
│   │       └── static/
│   │           ├── index.html
│   │           ├── js/
│   │           │   ├── p5.min.js
│   │           │   └── sketch.js
│   │           └── css/
│   │               └── style.css
└── pom.xml
```

---

## ⚙️ Instalación y ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/sebRedi/TableroInteractivoARSW
cd TableroInteractivoARSW
```

### 2. Compilar y ejecutar
```bash
mvn clean package
mvn spring-boot:run
```

El servidor se ejecutará en:
```
http://localhost:8080/
```

---

## Funcionamiento general

### Backend
El backend expone tres endpoints principales:

| Método | Endpoint | Descripción |
|---------|-----------|-------------|
| `POST` | `/api/board/stroke` | Registra un nuevo trazo (coordenadas y color). |
| `GET` | `/api/board/strokes` | Retorna todos los trazos actuales. |
| `DELETE` | `/api/board/clear` | Limpia completamente el tablero. |

El backend mantiene en memoria la lista de trazos actuales y la comparte con todos los clientes.

### Frontend
El cliente (ubicado en `/static/`) usa **p5.js** para renderizar un lienzo (`canvas`) interactivo.

- Cada usuario obtiene un color aleatorio al iniciar.
- Al mantener presionado el mouse, se envían las coordenadas de dibujo al backend.
- Cada 500 ms, el cliente solicita los trazos actualizados para simular comunicación en tiempo real.
- El botón “Borrar tablero” limpia el lienzo globalmente.

---

## 🧩 Archivos clave

### `index.html`
Estructura principal del cliente y carga de scripts.

### `sketch.js`
Contiene toda la lógica de interacción y sincronización con el backend mediante `fetch()`.

### `BoardController.java`
Controlador REST que maneja las peticiones de dibujo y borrado.

### `BoardService.java`
Servicio que mantiene los trazos en memoria y aplica operaciones sobre ellos.

---

## 📸 Capturas de ejemplo

### Dibujo compartido entre varios clientes
Cada cliente dibuja en su navegador y todos ven los cambios reflejados en tiempo real.

![img.png](img/result1.png)

---

## 🔮 Posibles mejoras futuras

- Implementar **WebSockets** para comunicación en tiempo real sin polling.
- Permitir al usuario **elegir su color y grosor de trazo**.
- Guardar los dibujos en una base de datos (por ejemplo, MongoDB o PostgreSQL).
- Agregar un contador de usuarios conectados.
- Exportar el tablero como imagen (`.png`).

---

## 👨‍💻 Autor

**Sebastián Galvis Briceño**
