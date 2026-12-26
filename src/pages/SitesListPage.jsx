import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import {
  List,
  ListItem,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from '@mui/material'

export default function SitesListPage() {
  const [sites, setSites] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  const [searchParams, setSearchParams] = useSearchParams()
  const q = searchParams.get('q') ?? ''

  useEffect(() => {
    fetch('https://adi-teacher-api.onrender.com/sites')
      .then(res => {
        if (!res.ok) {
          throw new Error('Network response was not ok')
        }
        return res.json()
      })
      .then(data => {
        setSites(data)
      })
      .catch(() => {
        setError(true)
      })
      .finally(() => setLoading(false))
  }, [])

  function handleSearch(e) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const value = String(formData.get('q') ?? '').trim()

    if (value === '') {
      setSearchParams({})
    } else {
      setSearchParams({ q: value })
    }
  }

  if (loading) {
    return (
      <>
        <CircularProgress size={20} /> טוען...
      </>
    )
  }

  if (error) {
    return <Alert severity="error">שגיאה בטעינה</Alert>
  }

  const filteredSites = sites.filter(site => site.name.includes(q))

  return (
    <>
      <title>כל האתרים - מדריך טיולים</title>

      <form onSubmit={handleSearch}>
        <TextField key={q} name="q" defaultValue={q} size="small" />
        <Button type="submit" variant="contained">
          חיפוש
        </Button>
      </form>

      <List>
        {filteredSites.map(site => (
          <ListItem key={site.id}>
            <Link to={`/sites/${site.id}`}>{site.name}</Link>
          </ListItem>
        ))}
      </List>
    </>
  )
}