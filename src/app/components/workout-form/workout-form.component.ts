import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutEntry } from '../../models/workout.model';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-workout-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule
  ],
  templateUrl: './workout-form.component.html',
  styleUrl: './workout-form.component.scss'
})
export class WorkoutFormComponent implements OnInit {
  workoutForm: FormGroup;
  isEditMode: boolean = false;
  workoutId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private workoutService: WorkoutService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.workoutForm = this.fb.group({
      activity: ['', Validators.required],
      durationMinutes: ['', [Validators.required, Validators.min(1)]],
      caloriesBurned: [null, [Validators.min(0)]],
      date: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit(): void {
    this.workoutId = this.route.snapshot.paramMap.get('id');
    if (this.workoutId) {
      this.isEditMode = true;
      this.workoutService.getWorkoutById(this.workoutId).subscribe(workout => {
        if (workout) {
          this.workoutForm.patchValue({
            ...workout,
            date: new Date(workout.date) // Convert date string back to Date object for date picker
          });
        } else {
          this.snackBar.open('Workout not found!', 'Dismiss', { duration: 3000 });
          this.router.navigate(['/workouts']);
        }
      });
    }
  }

  onSubmit(): void {
    if (this.workoutForm.valid) {
      const formValue = this.workoutForm.value;
      const workoutToSave: Omit<WorkoutEntry, 'id'> = {
        ...formValue,
        date: formValue.date.toISOString().split('T')[0] // Format date as YYYY-MM-DD string
      };

      if (this.isEditMode && this.workoutId) {
        this.workoutService.updateWorkout({ ...workoutToSave, id: this.workoutId } as WorkoutEntry);
        this.snackBar.open('Workout updated successfully!', 'Close', { duration: 3000 });
      } else {
        this.workoutService.addWorkout(workoutToSave);
        this.snackBar.open('Workout added successfully!', 'Close', { duration: 3000 });
      }
      this.router.navigate(['/workouts']);
    } else {
      this.snackBar.open('Please fill out all required fields correctly.', 'Close', { duration: 3000 });
    }
  }
}