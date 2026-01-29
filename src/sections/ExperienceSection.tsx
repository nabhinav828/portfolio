import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function ExperienceSection() {
  return (
    <SectionContainer
      id="experience"
      title="Experience"
      subtitle="Roles and impact—focused on outcomes, ownership, and measurable results."
    >
      <Stack spacing={2.5}>
        {profile.experience.map((e) => (
          <Card key={`${e.company}-${e.title}-${e.start}`} variant="outlined">
            <CardContent>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Stack spacing={0.25}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {e.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {e.company}
                    {e.location ? ` • ${e.location}` : ''}
                  </Typography>
                </Stack>
                <Chip label={`${e.start} — ${e.end}`} />
              </Stack>

              <Stack component="ul" spacing={1} sx={{ mt: 2, pl: 2.5 }}>
                {e.bullets.map((b, idx) => (
                  <Typography key={idx} component="li" variant="body2" sx={{ lineHeight: 1.65 }}>
                    {b}
                  </Typography>
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </SectionContainer>
  )
}

