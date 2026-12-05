Nike 3D Studio — Project Documentation
Project type: Full-stack 3D web application
Project name: Nike 3D Studio
Version: 1.0
Status: Planning
Primary purpose: Educational / portfolio project
1. Project overview
Nike 3D Studio is a web application where users can explore four selected Nike sneaker models, inspect them in an interactive 3D viewer, customise supported sneaker parts with colours, and save, edit, preview, or delete their designs.

The experience should feel like a premium footwear product showcase. The sneaker is the main visual focus; the interface should remain minimal and easy to use.

This is an independent educational project and is not an official Nike product, service, or website. Nike names, logos, and product designs are trademarks or intellectual property of their respective owners. Use brand assets and 3D models only when their licences or permissions allow the intended use. Do not imply endorsement by Nike.
2. Project objectives
- Present four sneaker models in a polished collection.
- Provide interactive 3D viewing, including rotation and zoom.
- Let users recolour supported model parts and see changes immediately.
- Save custom designs to MongoDB.
- Allow users to view, edit, preview, and delete saved designs.
- Demonstrate practical full-stack JavaScript and 3D web development.
3. Scope
Included
- Home page.
- Sneaker collection page.
- 3D customisation studio.
- My Designs page.
- Design Preview page.
- Four sneaker catalogue entries: Nike Air Force 1, Nike Air Jordan 1, Nike Dunk Low, and Nike Air Max.
- 3D GLB/GLTF loading and camera controls.
- Part-based colour customisation where supported by each model.
- Preset colour combinations and reset.
- Design CRUD operations through REST APIs.
- MongoDB persistence.
- Responsive layouts, loading states, error states, and empty states.
Excluded from version 1
- User accounts and authentication.
- Shopping cart, checkout, and payments.
- Orders, shipping, and inventory.
- Admin dashboard.
- Social sharing, comments, or public profiles.
- Multi-vendor or multi-brand catalogues.
- Microservices or complex cloud infrastructure.
4. Target users
- Students and developers exploring 3D web applications.
- Sneaker enthusiasts who want to experiment with colour combinations.
- Visitors who want to view and save simple sneaker concepts.
5. Supported sneaker catalogue
Sneaker	Slug	Model asset
Nike Air Force 1	air-force-1	air-force-1.glb
Nike Air Jordan 1	air-jordan-1	air-jordan-1.glb
Nike Dunk Low	dunk-low	dunk-low.glb
Nike Air Max	air-max	air-max.glb


The exact Air Max variant must be selected before sourcing its model. Do not silently substitute a different variant.
6. Main user journey
1. User opens Home.
2. User browses the collection.
3. User selects one sneaker.
4. Studio loads the selected 3D model.
5. User rotates or zooms the model.
6. User changes colours for parts supported by that model.
7. User enters a design name and saves the design.
8. The saved design appears in My Designs.
9. User can preview, edit, or delete it.
7. Success criteria
The first release is considered complete when:
- All five pages are navigable.
- All four catalogue entries are available.
- Each available 3D asset loads without a blocking error.
- Rotation and zoom work on desktop and touch devices.
- Every displayed colour control maps to a real supported mesh/material.
- Colour changes are visible immediately.
- Designs persist in MongoDB after a page refresh.
- Create, read, update, and delete design operations work.
- The interface handles loading, empty, and error states.
- No visible control is inert or falsely presented as functional.
8. Constraints and assumptions
- No authentication is included. Saved designs are shared within the application in version 1.
- A design stores a sneaker reference and a colour configuration, not a copy of the 3D model.
- Independent part customisation depends on the source GLB's mesh/material structure.
- A placeholder model may be used during UI development, but it must be clearly labelled and must not be represented as an authentic Nike model.
- The exact model assets and licences must be reviewed before final integration.
- The application is a learning project, not an official commercial Nike configurator.
9. Technology summary
Frontend
- React.js
- Vite
- JavaScript
- CSS3
- Tailwind CSS
- React Router DOM
- Axios
- Three.js
- React Three Fiber
- React Three Drei
- Lucide React
Backend
- Node.js
- Express.js
- JavaScript
- REST API
- Mongoose
- dotenv
- CORS
Database
- MongoDB
No TypeScript is planned. HTML5 is not listed as a selected project technology; React is used for UI development.
10. Deliverables
- Source code for frontend and backend.
- MongoDB schemas and seed data.
- API endpoints.
- Four model asset files or documented temporary substitutes.
- Setup instructions in README.
- This project documentation set.
- Basic test and verification notes.