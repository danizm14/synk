# Synk - Plataforma de Preguntas Científicas

Una plataforma web similar a Reddit pero enfocada en preguntas científicas donde cada respuesta está respaldada por estudios científicos verificados.

## Características

- 📚 **Feed de Preguntas Científicas**: Explora preguntas organizadas por categorías
- 🔬 **Respuestas Basadas en Evidencia**: Cada respuesta incluye referencias a estudios científicos
- ⬆️⬇️ **Sistema de Votos**: Vota por preguntas y respuestas útiles
- 🏷️ **Categorías y Etiquetas**: Organiza el contenido por áreas científicas
- ✅ **Verificación de Respuestas**: Respuestas verificadas por expertos
- 📖 **Referencias Científicas**: Enlaces a estudios con DOI y detalles completos

## Tecnologías

- **Next.js 14** - Framework React con App Router
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos modernos y responsivos
- **Lucide React** - Iconos
- **date-fns** - Manejo de fechas

## Instalación

### ⚠️ Requisito Previo: Instalar Node.js

**Node.js no está instalado en tu sistema.** 

Por favor, sigue estos pasos:

1. **Instala Node.js** (si aún no lo tienes):
   - Descarga desde [https://nodejs.org/](https://nodejs.org/) (versión LTS recomendada)
   - Ejecuta el instalador y sigue las instrucciones
   - **Reinicia PowerShell/CMD** después de instalar

2. **Verifica la instalación:**
   ```powershell
   node -v
   npm -v
   ```

3. **Configura el proyecto:**
   ```powershell
   .\setup.ps1
   ```

   O manualmente:
   ```powershell
   npm install
   ```

📖 **Para instrucciones detalladas, consulta [INSTALACION.md](INSTALACION.md)**

### Ejecutar la Aplicación

1. Inicia el servidor de desarrollo:
```bash
npm run dev
```

2. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

### Comandos Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter
- `npm run setup` - Instala las dependencias

## Estructura del Proyecto

```
├── app/
│   ├── page.tsx              # Página principal (feed)
│   ├── ask/
│   │   └── page.tsx          # Crear nueva pregunta
│   ├── question/
│   │   └── [id]/
│   │       ├── page.tsx      # Detalle de pregunta
│   │       └── answer/
│   │           └── page.tsx  # Responder pregunta
│   ├── layout.tsx            # Layout principal
│   └── globals.css           # Estilos globales
├── components/
│   ├── QuestionCard.tsx      # Tarjeta de pregunta
│   ├── AnswerCard.tsx        # Tarjeta de respuesta
│   ├── VoteButton.tsx        # Botón de votos
│   └── CategoryFilter.tsx    # Filtro de categorías
├── lib/
│   └── mockData.ts           # Datos de ejemplo
└── types/
    └── index.ts              # Tipos TypeScript
```

## Páginas Principales

- **/** - Feed principal con todas las preguntas
- **/ask** - Formulario para crear una nueva pregunta
- **/question/[id]** - Detalle de una pregunta con sus respuestas
- **/question/[id]/answer** - Formulario para responder una pregunta

## Próximos Pasos

- [ ] Integración con base de datos
- [ ] Sistema de autenticación
- [ ] Búsqueda avanzada
- [ ] Notificaciones
- [ ] Sistema de moderación
- [ ] API para estudios científicos

## Licencia

MIT

