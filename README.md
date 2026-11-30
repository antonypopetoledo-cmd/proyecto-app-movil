# Lima Go 🎭

Aplicación móvil para la publicación y difusión de eventos en **Lima Metropolitana** (culturales, tecnológicos, gastronómicos y recreativos), desarrollada con **React Native** y **Expo**, y respaldada en la nube con **Firebase**.

* **Curso:** Desarrollo de Aplicaciones Móviles · **Docente:** David William Cota Sencara · **Sección:** 32835  
* **Carrera:** Ingeniería de Software · **Universidad Tecnológica del Perú (UTP)**

---

## 👥 Integrantes y distribución del equipo

* **Alburqueque Melgarejo, Jamie (Jay)** — *Autenticación, seguridad, cámara, notificaciones/APK y UI/UX (`feature/auth` · `feature/camara-perfil` · `notification/apk`)*: Configuración de Firebase y `firestore.rules`, autenticación completa (ver contraseña, sesión persistente y recuperación), control de roles, foto de perfil con `expo-image-picker`, soporte de recordatorios/notificaciones, compilación con EAS (`eas.json` / `app.json`) y optimización visual/UX general (fechas cortas, ordenamiento y depuración de flujos).
* **Huaman Licla, Brandon** — *Persistencia, estadísticas y GPS (`feature/persistencia` · `feature/gps-mapa-detalle`)*: Cloud Firestore en tiempo real (`onSnapshot`), gestión de asistencias, geolocalización GPS (`expo-location`), mapa interactivo (`react-native-maps`) con cálculo de distancia y panel de estadísticas.
* **Pope Toledo, Jhon Antony** — *Servicios externos y multimedia (`feature/servicio-externo` · `feature/multimedia-publicar`)*: Confirmación **"Asistiré"**, notificaciones con EmailJS (bienvenida y asistencia), carga de flyers desde galería/cámara, pantalla de perfil y documentación (`README.md`).

---

## 🎯 Objetivo del Avance 3 (APF3)

Consolidar la aplicación integrando persistencia en la nube, autenticación segura, servicios externos, notificaciones/APK y hardware nativo:

* **Autenticación real (30%):** Firebase Authentication, recuperación de clave, sesión persistente y control de roles.
* **Persistencia en tiempo real (30%):** Cloud Firestore (`eventos`, `usuarios`, `favoritos`, `solicitudes`, `asistencias`) con reglas de seguridad.
* **Servicios externos (20%):** EmailJS para correos transaccionales y base para notificaciones (`functions/`).
* **Flujo completo, validación y hardware nativo (20%):** Subida multimedia, moderación, CRUD, geolocalización GPS, compilación de APK y encuesta UX.

---

## 🛠️ Prototipo, Tecnologías y Ejecución

* **Prototipo Figma:** [Ver diseño en Figma](https://www.figma.com/design/i8R0n1Ib4vVBKbJTFnSGT1/LimaGo?node-id=0-1&t=jaunEBU5tWa8YnDn-1)
* **Encuesta UX:** [Responder encuesta de validación](https://docs.google.com/forms/d/e/1FAIpQLSf7L0XzpkYxf6ITiLYHeo5hY71guDTkgwyjSfNuCYJsFLxGWw/viewform)
* **Stack tecnológico:** React Native (`0.88.1`), Expo SDK (`58.1.0`), React Navigation (`7`), Firebase (`Auth`, `Firestore`, base en `functions/`), EmailJS (`@emailjs/react-native`) y EAS CLI.
* **Permisos y hardware nativos:** `expo-image-picker` (Cámara y Galería), `expo-location` (GPS) y `react-native-maps`.

### Instalación y ejecución local

```bash
git clone https://github.com/antonypopetoledo-cmd/proyecto-app-movil.git
cd proyecto-app-movil
npm install
npx expo start
```

---

## 🔐 Cuentas de prueba

| Rol | Correo electrónico | Contraseña |
| :--- | :--- | :--- |
| **Usuario** | `jamieam1103@gmail.com` | `jay123456` |
| **Usuario** | `brandon09@gmail.com` | `...` |
| **Usuario** | `antonypopetoledo@gmail.com` | `...` |
| **Administrador** | `admin@gmail.com` | `admin123` |

> **Nota:** Los registros nuevos se crean por defecto con el rol **Usuario**. Todos los eventos creados o aprobados en Firestore se reflejan en tiempo real tanto en Expo Go como en el APK compilado.

---

## ✨ Funcionalidades principales

### Para Usuarios
* **Autenticación y bienvenida:** Registro, inicio de sesión con sesión persistente, recuperación de contraseña y correo automático de bienvenida vía **EmailJS**.
* **Exploración personalizada:** Selección de intereses iniciales, barra de búsqueda y filtros por categoría.
* **Gestión de eventos:** Favoritos sincronizados en tiempo real con Firestore y botón **"Asistiré"** con confirmación por correo.
* **Mapa y geolocalización:** Mapa interactivo con cálculo de distancia GPS en tiempo real hasta cada evento.
* **Publicación y perfil:** Creación de eventos con subida de flyers (`expo-image-picker`) y personalización de foto de perfil.

### Para Administradores
* **Gestión directa:** Vista adaptada con publicación inmediata de eventos (sin pasar por cola de revisión).
* **Moderación:** Aprobación o rechazo (con motivo) de las solicitudes enviadas por los usuarios.
* **Administración y métricas:** CRUD completo de eventos y panel (*dashboard*) de estadísticas generales.

---

## 🏗️ Flujo, Estructura y Seguridad

La arquitectura del proyecto organiza la navegación según el rol autenticado (`App.js`), protege los datos mediante reglas en `firestore.rules` y gestiona la compilación de binarios con EAS (`eas.json` / `app.json`). Además, implementa manejo explícito de permisos nativos con alertas al usuario y bloques `try/catch` para operaciones asíncronas.

* **Carpetas principales:** `assets/`, `data/`, `functions/`, `hooks/`, `navigation/`, `screens/`, `scripts/`, `services/`, `tests/` y `utils/`.

Para revisar el árbol completo de archivos y el detalle de las reglas de seguridad, consulta el repositorio fuente en GitHub.

---

## 📄 Licencia

Consulta el archivo [LICENSE](LICENSE) en la raíz del repositorio para más información.
