# ☀️ Buscador de Clima - API REST

## 📽️ Demo en Vivo
![Visualización del Buscador](./img/clima-demo.gif)

> Una aplicación web interactiva desarrollada en JavaScript Vanilla que consume datos climáticos en tiempo real mediante la integración de múltiples endpoints asíncronos de la API de OpenWeatherMap.

**[🔗 Ver Demo en Vivo](https://pabloramirezcasas.github.io/clima-api/)**

![Estado](https://img.shields.io/badge/Estado-Completado-green)

## 🚀 Funcionalidades Principales
- **Consulta Climática en Tiempo Real:** Obtención instantánea de temperatura actual, máxima y mínima de cualquier ubicación soportada.
- **Geocodificación Integrada:** Conversión automática de texto de ciudad y código de país en coordenadas geográficas precisas (latitud y longitud).
- **Control de Consultas Duplicadas:** Sistema automatizado de limpieza de nodos del DOM (`limpiarHTML()`) para asegurar consultas limpias en cada envío.
- **Interfaz Fluida con Feedback Visual:** Inserción de un componente CSS dinámico (*Spinner*) que mejora la experiencia de usuario durante el tiempo de espera de la solicitud de red.
- **Validación Práctica de Formularios:** Bloqueo de envíos incompletos con alertas visuales efímeras que se eliminan del DOM tras 3 segundos.

## 🛠️ Conceptos Técnicos Aplicados
- **Fetch API & Promesas:** Consumo de recursos de red asíncronos encadenando bloques `.then()` y capturando errores de red de forma segura mediante `.catch()`.
- **Flujo de Peticiones Encadenadas:** Diseño de lógica secuencial donde el resultado de la primera API (*Geocoding*) dicta los parámetros dinámicos obligatorios para la segunda API (*Weather Data*).
- **Desestructuración de Objetos Avanzada:** Extracción limpia y legible de propiedades anidadas profundamente dentro de la respuesta JSON (`const {name, main:{temp, temp_max,temp_min}} = datos`).
- **Conversión Numérica y Formateo:** Implementación de *Arrow Functions* puras combinadas con `parseInt` para transformar temperaturas nativas de escala Kelvin a grados Celsius ($^\circ\text{C}$).
- **Tailwind CSS:** Maquetación moderna basada en utilidades CSS con inputs accesibles y componentes responsivos adaptados a cualquier pantalla.

## 💡 Aprendizajes Clave
Este proyecto consolida la comunicación asíncrona mediante el consumo de **APIs REST de terceros**. El mayor reto técnico resuelto fue coordinar la dependencia de datos entre servicios: entender que no se puede consultar el clima de una ubicación sin resolver primero su posición geográfica en el mapa. 

Asimismo, se reforzó el tratamiento de datos crudos procedentes de servidores externos, abstrayendo la lógica de cálculo (conversión Kelvin-Celsius) de la interfaz de usuario. Este patrón de consumo y renderizado dinámico de objetos JSON externos es la base técnica fundamental para el posterior desarrollo de aplicaciones con la pila **MERN**.

## 🔧 Instalación y Despliegue Local
1. Clona este repositorio:
```bash
git clone https://github.com/PabloRamirezCasas/clima-api.git