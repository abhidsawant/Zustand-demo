import './App.css'
import { Box, Container, Typography } from "@mui/material"
import AddHabitForm from './components/AddHabitForm'
import HabitList from './components/HabitList'

function App() {

  return (
    <Container>
      <Box>
        <Typography variant='h2' component="h1" gutterBottom align='center'>
          Habit tracker
        </Typography>
        <AddHabitForm />
        <HabitList />
      </Box>
    </Container>
  )
}

export default App
