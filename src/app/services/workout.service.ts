import { Injectable, PLATFORM_ID, Inject } from '@angular/core';
import { WorkoutEntry } from '../models/workout.model';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { isPlatformBrowser } from '@angular/common'; // Import this

@Injectable({
  providedIn: 'root'
})
export class WorkoutService {
  private readonly STORAGE_KEY = 'healthChallengeTrackerWorkouts';
  private workoutsSubject: BehaviorSubject<WorkoutEntry[]>;
  public workouts$: Observable<WorkoutEntry[]>;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { // Inject PLATFORM_ID
    let storedWorkouts: WorkoutEntry[] = [];
    if (isPlatformBrowser(this.platformId)) { // Check if running in browser
      storedWorkouts = JSON.parse(localStorage.getItem(this.STORAGE_KEY) || '[]') as WorkoutEntry[];
    }
    this.workoutsSubject = new BehaviorSubject<WorkoutEntry[]>(storedWorkouts);
    this.workouts$ = this.workoutsSubject.asObservable();
  }

  private saveWorkouts(workouts: WorkoutEntry[]): void {
    if (isPlatformBrowser(this.platformId)) { // Only save if in browser
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(workouts));
    }
    this.workoutsSubject.next(workouts); // Emit new state (always do this for reactivity)
  }

  addWorkout(entry: Omit<WorkoutEntry, 'id'>): void {
    const currentWorkouts = this.workoutsSubject.getValue();
    const newWorkout: WorkoutEntry = {
      ...entry,
      id: crypto.randomUUID() // Generate a unique ID
    };
    const updatedWorkouts = [...currentWorkouts, newWorkout];
    this.saveWorkouts(updatedWorkouts);
  }

  getWorkouts(): Observable<WorkoutEntry[]> {
    return this.workouts$;
  }

  getWorkoutById(id: string): Observable<WorkoutEntry | undefined> {
    return this.workouts$.pipe(
      map(workouts => workouts.find(w => w.id === id))
    );
  }

  updateWorkout(updatedEntry: WorkoutEntry): void {
    const currentWorkouts = this.workoutsSubject.getValue();
    const updatedWorkouts = currentWorkouts.map(w =>
      w.id === updatedEntry.id ? updatedEntry : w
    );
    this.saveWorkouts(updatedWorkouts);
  }

  deleteWorkout(id: string): void {
    const currentWorkouts = this.workoutsSubject.getValue();
    const updatedWorkouts = currentWorkouts.filter(w => w.id !== id);
    this.saveWorkouts(updatedWorkouts);
  }

  // Optional: Clear all workouts
  clearAllWorkouts(): void {
    this.saveWorkouts([]);
  }
}