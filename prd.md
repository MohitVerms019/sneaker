Product Requirements Document (PRD)
1. Product summary
Nike 3D Studio is a compact web-based sneaker viewer and colour customisation tool. It allows visitors to choose one of four sneaker models, inspect it in 3D, customise supported parts, and save designs.
2. Product goals
1. Make sneaker exploration visually engaging.
2. Make 3D interaction intuitive for first-time users.
3. Provide immediate visual feedback when colours change.
4. Make saving and managing designs straightforward.
5. Keep the scope realistic for a small student full-stack project.
3. Pages and requirements
P-01 — Home
- Show the site identity and primary navigation.
- Show a hero section with the message “DESIGN YOUR NEXT ICON.”
- Provide Explore Collection and Start Creating actions.
- Feature the four supported sneakers.
- Explain the studio briefly.
- Include a footer with navigation and independent-project notice.
P-02 — Collection
- Display all four sneaker entries.
- Each card shows a thumbnail, name, short description, and actions.
- View 3D / Customise opens the studio with the selected sneaker.
- Cards adapt to desktop, tablet, and mobile layouts.
P-03 — 3D Studio
- Load the selected sneaker model.
- Support orbit/rotation and zoom.
- Show the selected sneaker name.
- Show colour controls only for parts supported by the model.
- Provide preset combinations.
- Provide a reset action.
- Allow a design name to be entered.
- Save the current design through the backend.
- Show loading and model-error states.
P-04 — My Designs
- Retrieve saved designs from the backend.
- Show design name, sneaker, preview/thumbnail, and colour summary.
- Provide Preview, Edit, and Delete actions.
- Confirm before deletion.
- Show an empty state when no designs exist.
- Show a useful error state if the API is unavailable.
P-05 — Design Preview
- Show the selected design and sneaker.
- Show the design name and saved colour values.
- Provide Open in Studio and Back to My Designs actions.
- Handle an invalid or missing design ID gracefully.
4. Functional requirements
ID	Requirement	Priority
FR-01	Display the four supported sneaker catalogue entries	Must
FR-02	Navigate between the five pages	Must
FR-03	Load a selected GLB/GLTF model	Must
FR-04	Rotate and zoom the 3D model	Must
FR-05	Recolour supported model parts in real time	Must
FR-06	Apply a preset colour combination	Should
FR-07	Reset to the model's default colours	Must
FR-08	Save a named design to MongoDB	Must
FR-09	Retrieve all saved designs	Must
FR-10	Retrieve one saved design	Must
FR-11	Update a saved design	Must
FR-12	Delete a saved design	Must
FR-13	Display loading, error, and empty states	Must
FR-14	Work on desktop, tablet, and mobile	Must


5. Non-functional requirements
- Usability: controls should be clearly labelled and understandable.
- Performance: avoid unnecessarily large assets; compress and optimise models where possible.
- Reliability: API failures and missing model files must not crash the whole application.
- Maintainability: use reusable components and separate UI, 3D, API, and data logic.
- Responsiveness: support common desktop, tablet, and mobile viewport sizes.
- Accessibility: provide readable contrast, keyboard-accessible controls, labels, and focus states.
- Security: validate API input, keep secrets in environment variables, and configure CORS deliberately.
6. User stories and acceptance criteria
Browse sneakers
As a visitor, I want to browse the four sneakers so that I can choose one to customise.
- Acceptance: all four entries appear with a name and thumbnail or clearly labelled placeholder.
- Acceptance: selecting a sneaker opens the studio for that sneaker.
Inspect a sneaker
As a visitor, I want to rotate and zoom a sneaker so that I can inspect it from different angles.
- Acceptance: pointer/touch orbit and zoom work.
- Acceptance: camera controls remain within sensible limits.
Customise colours
As a visitor, I want to change the colour of a sneaker part so that I can create a variation.
- Acceptance: only supported parts are shown.
- Acceptance: the 3D model updates immediately.
- Acceptance: reset restores the model defaults.
Save a design
As a visitor, I want to save a named design so that I can revisit it.
- Acceptance: name and sneaker reference are validated.
- Acceptance: the API persists the design.
- Acceptance: the saved design appears in My Designs after refresh.
Manage designs
As a visitor, I want to edit and delete saved designs.
- Acceptance: edit opens the selected design in the studio with saved colours.
- Acceptance: update persists changes.
- Acceptance: delete removes the design and refreshes the list.
7. Out of scope
Authentication, payments, shopping, order fulfilment, admin tools, social networking, and additional brands are excluded from version 1.