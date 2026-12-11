# Travlr Getaways

Travlr Getaways is a full-stack travel booking and administrative management web application built with the MEAN stack (**MongoDB**, **Express.js**, **Angular**, and **Node.js**). The application pairs a public customer-facing website with a secured single-page administrative dashboard to support browsing travel packages alongside creating, updating, and removing trip records.

## Architecture

### Frontend Approaches: Express MVC Views vs. Angular SPA
The customer-facing side of Travlr Getaways is implemented inside `app_server` using Express routing, controllers, and Handlebars (`.hbs`) templates served alongside static HTML, CSS, and client-side JavaScript assets in `public/`. When a visitor requests a route such as `/travel`, Express retrieves trip records from MongoDB, renders the view on the server, and sends complete HTML documents to the browser. Page transitions rely on standard HTTP request-response cycles and browser reloads, which provides straightforward server-rendered delivery and strong search engine visibility for public visitors.

The administrative interface inside `app_admin` (`travlr-admin`) uses an Angular Single-Page Application (SPA) built with TypeScript, HTML, CSS, and the Angular CLI. Instead of requesting new HTML pages from the server on every navigation step, Angular loads a client-side application bundle and swaps views dynamically inside `<router-outlet>` via client-side routing (`app.routes.ts`). Communication with the backend runs asynchronously over HTTP using `HttpClient`, RxJS `Observable` streams, and Cross-Origin Resource Sharing (CORS) headers configured for `http://localhost:4200`.

### Why MongoDB Was Used for the Backend
MongoDB provides a flexible, document-oriented NoSQL data store that pairs naturally with JavaScript and TypeScript across the MEAN stack. Trip packages (`code`, `name`, `length`, `start`, `resort`, `perPerson`, `image`, and `description`) map directly to JSON-like BSON documents and Mongoose schemas without requiring rigid relational table joins or heavy schema migrations as tour attributes evolve. This structure supports fast reads for browsing trips while keeping application models cohesive across the API and client layers.

## Functionality

### JSON vs. JavaScript and Connecting Frontend to Backend
JavaScript is a full programming language capable of executing logic, manipulating the DOM, handling events, and running server-side code in Node.js. JSON (JavaScript Object Notation) is a lightweight, language-independent text data format built on key-value pairs and arrays for structuring and exchanging data. While JSON syntax resembles JavaScript object literals, JSON does not support functions, comments, or object methods, and it requires double-quoted keys and strings. JSON acts as the shared data contract tying the frontend and backend together: Express API controllers serialize Mongoose documents into JSON responses, and the Angular SPA parses those JSON payloads into strongly typed TypeScript interfaces (`Trip`) and sends JSON or form-encoded payloads back during write operations.

### Refactoring for Efficiency and Benefits of Reusable UI Components
Improving functionality and reliability required refactoring across both the frontend and backend during development. On the Angular side, standalone components were updated with explicit `CommonModule` and `ReactiveFormsModule` imports to resolve template and form compilation errors, and `ChangeDetectorRef.detectChanges()` was added inside asynchronous `getTrip()` subscriptions so zoneless change detection immediately populated the edit form. Data access and authentication logic were also isolated into dedicated services (`TripDataService` and `AuthenticationService`) rather than embedding HTTP calls directly inside view components. On the Express and CSS side, route handlers were aligned cleanly with parameterized `:tripCode` endpoints, explicit CORS headers were configured for port `4200`, and `#sites li img` rules were added in `public/css/style.css` so custom reef photographs (`reef4.jpg` and `reef5.jpg`) scaled properly on `/travel`.

Reusable UI components—such as `TripCard` receiving trip data via `@Input()` property binding—keep card layout, currency formatting, and visual styling uniform across every trip package while reducing duplicate markup. Centralizing presentation rules inside a single component also means updating a card layout or validation behavior once applies consistently across the application.

## Testing

### HTTP Methods, Endpoints, and Security in Full-Stack Testing
RESTful API testing centers on verifying that each HTTP method and endpoint enforces its intended read, write, and resource-targeting behavior:

* `GET /api/trips` and `GET /api/trips/:tripCode` retrieve all trips or a single trip by code.
* `POST /api/trips` creates a new trip record (`201 Created`).
* `PUT /api/trips/:tripCode` updates an existing trip matched by `:tripCode`.
* `DELETE /api/trips/:tripCode` removes a specific trip (`204 No Content`).
* `POST /api/register` and `POST /api/login` handle user registration and authentication token issuance.

Adding JSON Web Token (JWT) authentication changes API and SPA testing because protected write operations require valid credentials and a `Bearer` token rather than open requests. Effective testing therefore covers both positive paths—logging in for a token (`200 OK`), creating a trip with a valid token (`201 Created`), editing existing trip data, and deleting temporary test records (`204 No Content`)—and negative paths, such as sending write requests with no authentication (`401 Unauthorized`), attempting duplicate user registration (`400 Bad Request` via unique email index enforcement), and verifying the SPA hides admin actions when logged out.

## Reflection

### Course Impact and Career Readiness
Building Travlr Getaways across the MEAN stack reinforced how client interfaces, RESTful APIs, authentication middleware, and NoSQL databases fit together into a single cohesive system. Working through real integration issues—such as CORS configuration, async change detection, ISO date formatting (`yyyy-MM-dd`) inside HTML date inputs, and token-protected endpoints—strengthened practical debugging habits and full-stack architectural awareness.

These experiences build directly toward software engineering and full-stack development goals by demonstrating the ability to design modular components, integrate databases and APIs, apply authentication controls, and document technical systems clearly in artifacts like a Software Design Document and repository README.
