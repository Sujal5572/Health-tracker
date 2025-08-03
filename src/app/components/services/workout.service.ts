import { Injectable } from '@angular/core';
import { Workout } from '../models/workout.model';

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private storageKey = 'workouts';

  getWorkouts(): Workout[] {
    return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
  }

  addWorkout(workout: Workout): void {
    const workouts = this.getWorkouts();
    workouts.push(workout);
    localStorage.setItem(this.storageKey, JSON.stringify(workouts));
  }

  updateWorkout(workout: Workout): void {
    const workouts = this.getWorkouts().map(w => w.id === workout.id ? workout : w);
    localStorage.setItem(this.storageKey, JSON.stringify(workouts));
  }

  deleteWorkout(id: number): void {
    const workouts = this.getWorkouts().filter(w => w.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(workouts));
  }

  getById(id: number): Workout | undefined {
    return this.getWorkouts().find(w => w.id === id);
  }
}
