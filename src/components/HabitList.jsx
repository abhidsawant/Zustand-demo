import React from 'react'
import  { Box, Button, Grid, Paper, Typography } from "@mui/material"
import { useHabitStore } from '../store/store';
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteIcon from "@mui/icons-material/Delete";

const HabitList = () => {

    const { habits, removeHabit, markCompleted } = useHabitStore();

    const today = new Date().toISOString().split("T")[0];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 4}}>
        { habits.length > 0 ? (
            habits.map((habit) => (
                <Paper key={habit.id} elevation={2} sx={{ p: 2 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <Box>
                            <Typography variant="h6">{habit.name}</Typography>
                            <Typography variant="body2">{habit.frequency}</Typography>
                        </Box>
                        <Box sx={{ display: "flex", gap: 1 }}>
                            <Button 
                                variant='outlined' 
                                color={habit.completedDates.includes(today) ? "success" : "primary"}
                                startIcon={<CheckCircleIcon />}
                                onClick={() => {
                                    if(habit.completedDates.includes(today)) return;
                                    markCompleted(habit.id, today);
                                }}
                            >
                                {
                                    habit.completedDates.includes(today) ? "Completed" : "Mark as Completed"
                                }
                            </Button>
                            <Button 
                                variant='contained' 
                                color='error' 
                                startIcon={<DeleteIcon />}
                                onClick={() => removeHabit(habit.id)}
                            >
                                Remove
                            </Button>
                        </Box>
                    </Box>
                </Paper>
            ))
        ) : "No habits added yet."}
    </Box>
  )
}

export default HabitList