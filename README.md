# Student Management System

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.4.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

# Student Management System

An Angular MVP for managing student records through a clean, responsive workspace dashboard. The application is designed for administrators who need to quickly review enrollment, maintain student details, and monitor attendance information.

## Features

- Overview dashboard with enrollment statistics and recently added students
- Student directory with search by name or student ID
- Department and academic year filters
- Add, edit, view, and delete student records
- Reactive form validation for required fields, email, phone, and student ID
- Delete confirmation before removing a record
- Attendance summary with daily totals and weekly trends
- Reports page with enrollment, attendance, and department report actions
- Responsive layout for desktop and mobile screens
- Local browser persistence using `localStorage`

## Pages

| Route | Description |
| --- | --- |
| `/workspace` | Workspace landing page |
| `/overview` | Dashboard statistics and recent students |
| `/students` | Student directory and CRUD operations |
| `/attendance` | Attendance overview and weekly rhythm |
| `/reports` | Enrollment, attendance, and department reports |

## Technology

- Angular 22
- TypeScript
- Standalone Angular components
- Angular Reactive Forms
- Angular Router
- CSS
- Browser `localStorage`

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Open `http://localhost:4200/` in a browser. The app reloads automatically when source files change.

### Create a production build

```bash
npm run build
```

The compiled application is written to `dist/student-management`.

### Run tests

```bash
npm test
```

## Data Storage

The MVP stores student records in the browser's `localStorage`, so records remain available after refreshing the page on the same browser. Clearing browser storage resets the application to its sample student records.

The storage service is isolated in `src/app/student.service.ts`, making it straightforward to replace with a REST API backed by SQL Server, MongoDB, or another database in a future version.

## Project Structure

```text
src/app/
├── app.ts              # Dashboard state, forms, filters, and page navigation
├── app.html            # Workspace layout and page views
├── app.css             # Responsive visual design
├── app.routes.ts       # Workspace routes
├── student.model.ts    # Student data contract
└── student.service.ts  # Student CRUD and local persistence
```

## Future Enhancements

- REST API and database integration
- Authentication and role-based access
- Pagination and server-side search
- Attendance record management
- Grades and marks management
- Export to Excel or PDF
- Student profile photos and notifications
