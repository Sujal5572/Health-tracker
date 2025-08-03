import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { WorkoutService } from '../../services/workout.service';
import { WorkoutEntry } from '../../models/workout.model';
import { ChartsComponent } from '../charts/charts.component'; // Import the ChartsComponent

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    ChartsComponent // Include ChartsComponent in imports
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  totalMinutes: number = 0;
  totalWorkouts: number = 0;
  averageDuration: number = 0;
  workoutsByDate: { [key: string]: number } = {};
  workoutsByActivity: { [key: string]: number } = {};

  constructor(private workoutService: WorkoutService) {}

  ngOnInit(): void {
    this.workoutService.getWorkouts().subscribe(workouts => {
      this.calculateStats(workouts);
    });
  }

  private calculateStats(workouts: WorkoutEntry[]): void {
    this.totalMinutes = workouts.reduce((sum, entry) => sum + entry.durationMinutes, 0);
    this.totalWorkouts = workouts.length;
    this.averageDuration = this.totalWorkouts > 0 ? this.totalMinutes / this.totalWorkouts : 0;

    this.workoutsByDate = workouts.reduce((acc, entry) => {
      const date = entry.date; // Date is already YYYY-MM-DD
      acc[date] = (acc[date] || 0) + entry.durationMinutes;
      return acc;
    }, {} as { [key: string]: number });

    this.workoutsByActivity = workouts.reduce((acc, entry) => {
      const activity = entry.activity;
      acc[activity] = (acc[activity] || 0) + entry.durationMinutes;
      return acc;
    }, {} as { [key: string]: number });
  }
}