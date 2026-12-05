1. Technical overview
The system uses a React frontend, an Express backend, and MongoDB. The frontend communicates with the backend through JSON REST APIs. The 3D viewer uses Three.js through React Three Fiber and Drei.
2. Technology decisions
Frontend
- React.js: component-based user interface.
- Vite: local development server and production build.
- JavaScript: application language.
- CSS3 and Tailwind CSS: layout, styling, responsive design.
- React Router DOM: page routing.
- Axios: HTTP requests.
- Three.js, React Three Fiber, Drei: 3D rendering and controls.
- Lucide React: interface icons.
Backend
- Node.js: JavaScript runtime.
- Express.js: HTTP server and route handling.
- Mongoose: MongoDB schema and model layer.
- dotenv: environment configuration.
- CORS: controlled cross-origin access.
Database
- MongoDB stores sneaker catalogue records and saved design records.
3. Runtime architecture
Browser:
- React pages and reusable components.
- React state/context for current studio selection and unsaved editor state.
- Three.js canvas for model rendering.
- Axios service layer for API requests.
Server:
- Express routes receive requests.
- Controllers validate and process requests.
- Mongoose models read/write MongoDB.
- Central error middleware formats errors.
4. Suggested dependencies
Frontend:
- react, react-dom, vite
- react-router-dom
- axios
- tailwindcss and the Vite-compatible Tailwind setup selected at project creation
- three
- @react-three/fiber
- @react-three/drei
- lucide-react
Backend:
- express
- mongoose
- cors
- dotenv
- Development dependency: nodemon
Use current compatible stable versions at implementation time. Avoid installing duplicate or unnecessary libraries.
5. Model asset requirements
- Use .glb or .gltf assets.
- Keep model files in frontend/public/models/.
- Keep thumbnails and supporting images in frontend/public/images/.
- Record the asset source, licence, attribution requirements, and selected model variant.
- Inspect each model before building the customisation mapping.
- Check mesh names, material names, transforms, scale, orientation, texture dependencies, and file size.
- Do not assume the same mesh names across all four models.
- Create a per-model mapping from semantic parts (upper, midsole, outsole, laces, logo/Swoosh, heel) to actual mesh/material identifiers.
- If a semantic part is not separable, hide or disable that control and explain why.
6. Customisation implementation requirements
- Preserve original materials and textures where possible.
- Store original material properties so Reset can restore them.
- Clone materials when needed to prevent unintended shared-material changes.
- Ensure recolouring one part does not recolour unrelated meshes.
- Support hexadecimal colour values.
- Persist the semantic colour configuration, not runtime Three.js objects.
- Reapply saved colours after the model loads.
- Treat unsupported parts as unavailable rather than pretending they work.
7. API and data requirements
- API base path: /api.
- Use JSON request and response bodies.
- Use MongoDB ObjectIds for document identifiers.
- Validate IDs and required fields.
- Return meaningful HTTP status codes.
- Use a consistent error response shape.
- Do not expose database credentials or secrets to the frontend.
8. Environment configuration
Backend .env example:
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/nike_3d_studio
CLIENT_ORIGIN=http://localhost:5173
Frontend environment example:
VITE_API_BASE_URL=http://localhost:5000/api
Use .env.example files with placeholder values. Do not commit real .env files or credentials.
9. Quality requirements
- Frontend and backend must start independently.
- Backend must report database connection failures clearly.
- API requests must handle loading and failure states.
- 3D model loading must have a fallback/error state.
- Avoid blocking the entire interface while one model is loading.
- Use reusable components and keep 3D logic separate from page layout.
- Test CRUD operations and model-specific colour mappings.
10. Deployment considerations
Deployment provider is intentionally undecided. Select hosting only after the local application works. Confirm that the chosen host supports the backend runtime, MongoDB connectivity, static model asset delivery, and appropriate file-size limits.