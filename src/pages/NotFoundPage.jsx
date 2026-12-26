import { Link } from 'react-router'
import { Typography, Button } from '@mui/material'

export default function NotFoundPage() {
  return (
    <>
      <title>404 - מדריך טיולים</title>
      <Typography variant="h4">עמוד לא נמצא (404)</Typography>
      <Button component={Link} to="/">חזרה לבית</Button>
    </>
  )
}