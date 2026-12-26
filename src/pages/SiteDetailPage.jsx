import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router'
import {
  Card,
  Typography,
  Chip,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material'

export default function SiteDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [site, setSite] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    fetch(`https://adi-teacher-api.onrender.com/sites/${id}`)
      .then(res => {
        if (res.status === 404) {
          setNotFound(true)
          return null
        }
        if (!res.ok) throw new Error()
        return res.json()
      })
      .then(data => setSite(data))
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <>
        <CircularProgress size={20} /> טוען...
      </>
    )
  }

  if (error) return <Alert severity="error">הטעינה נכשלה</Alert>

  if (notFound) {
    return (
      <>
        <title>האתר לא נמצא - מדריך טיולים</title>
        <p>האתר לא נמצא</p>
        <Button component={Link} to="/sites">לרשימת האתרים</Button>
      </>
    )
  }

  if (!site) return null

  return (
    <>
      <title>{`${site.name} - מדריך טיולים`}</title>
      <Card>
        <Typography variant="h5">{site.name}</Typography>
        <Chip label={site.area} size="small" />
        <Typography>{site.description}</Typography>
        <Button variant="outlined" onClick={() => navigate(-1)}>חזרה</Button>
      </Card>
    </>
  )
}