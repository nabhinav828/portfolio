import { Box, Button, Container, Stack, Typography } from '@mui/material'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import { profile } from '../data/profile'

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function HomeSection() {
  return (
    <Box
      component="header"
      id="home"
      sx={{
        py: { xs: 10, sm: 12 },
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
      }}
    >
      <Container maxWidth="lg">
        <Stack spacing={2.5} sx={{ maxWidth: 900 }}>
          <Typography variant="overline" color="text.secondary">
            {profile.location ?? ''}
          </Typography>
          <Typography variant="h2" component="h1" sx={{ fontWeight: 900, letterSpacing: -0.6 }}>
            {profile.name}
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ fontWeight: 500 }}>
            {profile.headline}
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 780, fontSize: 18 }}>
            {profile.summary}
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
            <Button variant="contained" size="large" onClick={() => scrollToId('projects')}>
              View projects
            </Button>
            <Button
              variant="outlined"
              size="large"
              endIcon={<ArrowDownwardIcon />}
              onClick={() => scrollToId('about')}
            >
              Learn more
            </Button>
          </Stack>

          <Stack direction="row" spacing={1.25} sx={{ pt: 1, flexWrap: 'wrap' }}>
            {profile.socials.map((s) => (
              <Button
                key={s.href}
                variant="text"
                color="inherit"
                href={s.href}
                target="_blank"
                rel="noreferrer"
                sx={{ textTransform: 'none' }}
              >
                {s.label}
              </Button>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}

