# LifeOS Dashboard 🚀

Un sistema integral de gestión personal (ERP) construido con una arquitectura moderna desacoplada. Permite a los usuarios rastrear sus finanzas, hábitos diarios y progreso de composición corporal (Body Recomposition).

## 🛠 Tecnologías

### Frontend
- **React + Vite**: Para una interfaz ultra-rápida.
- **Recharts**: Visualización de datos (Gráficas de peso).
- **CSS Modules/Variables**: Diseño moderno sin frameworks pesados.

### Backend
- **PHP 8 (Nativo)**: API RESTful modular.
- **MySQL**: Base de datos relacional con integridad referencial.
- **PDO**: Capa de abstracción de datos segura contra inyecciones SQL.

## ✨ Funcionalidades
1.  **Tracker de Finanzas**: Registro de ingresos/egresos con cálculo de balance en tiempo real.
2.  **Habit Tracker**: Sistema de checkbox diario con persistencia en DB.
3.  **Body Recomposition**: Gráfica de línea suave para seguimiento de peso corporal con ajuste de escala automático.

## 📦 Instalación Local

1. Clonar el repositorio.
2. Importar el archivo `database.sql` en tu gestor MySQL.
3. Configurar `backend/config/db.php` con tus credenciales.
4. Iniciar Backend: `php -S localhost:8000` dentro de `/backend`.
5. Iniciar Frontend: `npm run dev` dentro de `/frontend`.