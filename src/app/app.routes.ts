import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'overview' },
	{ path: 'workspace', title: 'Workspace | Northstar', loadComponent: () => import('./app').then((module) => module.App) },
	{ path: 'overview', title: 'Overview | Northstar', loadComponent: () => import('./app').then((module) => module.App) },
	{ path: 'students', title: 'Students | Northstar', loadComponent: () => import('./app').then((module) => module.App) },
	{ path: 'attendance', title: 'Attendance | Northstar', loadComponent: () => import('./app').then((module) => module.App) },
	{ path: 'reports', title: 'Reports | Northstar', loadComponent: () => import('./app').then((module) => module.App) },
	{ path: '**', redirectTo: 'overview' }
];
