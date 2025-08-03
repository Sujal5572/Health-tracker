import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { WorkoutListComponent } from './components/workout-list/workout-list.component';
import { WorkoutFormComponent } from './components/workout-form/workout-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'workouts', component: WorkoutListComponent },
  { path: 'add-workout', component: WorkoutFormComponent },
  { path: 'edit-workout/:id', component: WorkoutFormComponent },
  { path: '**', redirectTo: '/dashboard' } // Wildcard route for any unmatched URL
];