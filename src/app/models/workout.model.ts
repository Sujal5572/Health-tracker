export interface WorkoutEntry {
    id: string; // Unique identifier for the entry
    activity: string; // e.g., "Running", "Weightlifting", "Yoga"
    durationMinutes: number; // Duration of the activity in minutes
    caloriesBurned?: number; // Optional: Calories burned
    date: string; // Date of the workout (e.g., "YYYY-MM-DD")
    notes?: string; // Optional: Any additional notes
  }