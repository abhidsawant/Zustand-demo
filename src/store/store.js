import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useHabitStore = create(persist((set, get) => {
  return {
    habits: [],

    addHabit: (name, frequency) => {
      let stateObj = get();
      console.log("State Object:", stateObj);
      set((state) => {
        return {
            habits: [
                ...state.habits, 
                { 
                    id: Date.now().toString(),
                    name, 
                    frequency, 
                    completedDates: [],
                    createdAt: new Date().toISOString()
                }
            ],
        };
      })},
    removeHabit: (id) => 
        set((state) => {
            return {
                habits: state.habits.filter((habit) => habit.id !== id)
            };
        }),
    markCompleted: (id, date) => 
        set((state) => {
            return {
                habits: state.habits.map((habit) => {
                    if (habit.id === id) {
                        return { 
                            ...habit, 
                            completedDates: habit.completedDates.includes(date) ? 
                                habit.completedDates.filter((d) => d !== date) 
                                : 
                                    [...habit.completedDates, date] };
                    }
                    return habit;
                })
            }
        }),
  };
}, { name: "habit-store" }));
