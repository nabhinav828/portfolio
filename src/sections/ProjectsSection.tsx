import {
  Card,
  CardActions,
  CardContent,
  Chip,
  Link,
  Stack,
  Typography,
  Button,
} from '@mui/material'
import Grid from '@mui/material/Grid'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import GitHubIcon from '@mui/icons-material/GitHub'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function ProjectsSection() {
  return (
    <SectionContainer
      id="projects"
      title="Projects"
      subtitle="A few things I’ve built—clean UX, pragmatic architecture, and production-ready deployment."
    >
      <Grid container spacing={2.5}>
        {profile.projects.map((p) => (
          <Grid key={p.name} size={{ xs: 12, md: 6 }}>
            <Card variant="outlined" sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardContent sx={{ flex: 1 }}>
                <Stack spacing={1.25}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {p.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.65 }}>
                    {p.description}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
                    {p.tech.map((t) => (
                      <Chip key={t} label={t} size="small" />
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2, pt: 0 }}>
                {p.links?.github ? (
                  <Button
                    size="small"
                    startIcon={<GitHubIcon />}
                    component={Link}
                    href={p.links.github}
                    target="_blank"
                    rel="noreferrer"
                    sx={{ textTransform: 'none' }}
                  >
                    Code
                  </Button>
                ) : null}
                {p.links?.live ? (
                  <Button
                    size="small"
                    startIcon={<OpenInNewIcon />}
                    component={Link}
                    href={p.links.live}
                    target="_blank"
                    rel="noreferrer"
                    sx={{ textTransform: 'none' }}
                  >
                    Live
                  </Button>
                ) : null}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  )
}

