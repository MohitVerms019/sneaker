Development method
Build the project incrementally. Complete and verify each phase before beginning the next. The documentation is the source of truth. Do not silently add features, change the stack, or expand the scope.
Phase 0 — Documentation and planning
- Review all project documents.
- Confirm page list, requirements, architecture, data model, and API contract.
- Resolve the exact Nike Air Max variant.
- Identify possible model asset sources and licence requirements.
- Record risks and open decisions.
Exit criteria: project scope and technical plan are understood; open decisions are documented.
Phase 1 — Project foundation
- Create root project structure.
- Create React/Vite frontend.
- Create Express backend.
- Install only required dependencies.
- Configure CSS/Tailwind.
- Configure environment variable examples.
- Add basic health endpoint.
- Configure MongoDB connection.
- Verify frontend and backend run independently.
Exit criteria: both servers start; backend health endpoint responds; database connection is verified or a clear setup blocker is documented.
Phase 2 — UI foundation and pages
- Build navigation and footer.
- Build Home.
- Build Collection.
- Build Studio layout shell with a temporary labelled placeholder.
- Build My Designs.
- Build Design Preview.
- Add responsive layouts and common UI states.
- Add route navigation.
Exit criteria: all five pages are navigable and responsive; temporary 3D placeholder is clearly labelled.
Phase 3 — 3D asset research and integration
- Select exact model assets for all four sneaker entries.
- Verify licence/permission and attribution requirements.
- Inspect GLB/GLTF structure and file size.
- Record mesh/material mappings per model.
- Add assets to the frontend public models directory.
- Build reusable viewer, model, lighting, and camera components.
- Implement loading and error states.
- Test each model separately.
Exit criteria: each selected model loads and can be rotated/zoomed; asset source and usage terms are recorded.
Phase 4 — 3D customisation
- Define supported semantic parts per model.
- Implement safe material cloning and original-material tracking.
- Implement colour controls only for supported parts.
- Implement live colour updates.
- Implement presets and reset.
- Reapply saved colour configuration when opening an existing design.
- Test that changing one part does not unintentionally change another.
Exit criteria: every displayed colour control works on its mapped model part; unsupported parts are not presented as functional.
Phase 5 — Backend and database
- Implement Sneaker and Design Mongoose schemas.
- Implement seed data for four sneakers.
- Implement sneaker GET endpoints.
- Implement design CRUD endpoints.
- Add validation and central error handling.
- Test endpoints with an API client.
- Confirm MongoDB persistence.
Exit criteria: all documented API endpoints pass basic positive and negative tests.
Phase 6 — Frontend/backend integration
- Add Axios service functions.
- Load catalogue data from the API.
- Save designs to MongoDB.
- Load My Designs from the API.
- Implement design preview.
- Implement edit and delete flows.
- Add success, loading, empty, and error states.
Exit criteria: all user journeys work end-to-end and saved data remains after refresh.
Phase 7 — Quality assurance and polish
- Test all routes and actions.
- Test all four models and each supported part mapping.
- Test invalid form values and API failures.
- Test desktop, tablet, and mobile layouts.
- Optimise model sizes and rendering performance.
- Fix console errors and broken links.
- Check accessibility basics.
- Update README with setup and run instructions.
Exit criteria: acceptance criteria in the PRD are met; known limitations are documented.
Phase 8 — Deployment (optional)
- Select suitable frontend and backend hosting.
- Configure production environment variables.
- Configure production MongoDB access.
- Verify static GLB delivery and file-size limits.
- Configure CORS for deployed frontend origin.
- Deploy and smoke-test the application.