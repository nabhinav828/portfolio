import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function EducationSection() {
  return (
    <SectionContainer id="education" title="Education" subtitle="Academic background and highlights.">
      <Stack spacing={2.5}>
        {profile.education.map((e) => (
          <Card key={`${e.school}-${e.degree}-${e.start}`} variant="outlined">
            <CardContent>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                alignItems={{ xs: 'flex-start', sm: 'center' }}
                justifyContent="space-between"
              >
                <Stack spacing={0.25}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {e.school}
                  </Typography>
                  <Typography color="text.secondary">
                    {e.degree}
                    {e.location ? ` • ${e.location}` : ''}
                  </Typography>
                </Stack>
                <Chip label={`${e.start} — ${e.end}`} />
              </Stack>

              {e.details?.length ? (
                <Stack component="ul" spacing={1} sx={{ mt: 2, pl: 2.5 }}>
                  {e.details.map((d, idx) => (
                    <Typography key={idx} component="li" variant="body2" sx={{ lineHeight: 1.65 }}>
                      {d}
                    </Typography>
                  ))}
                </Stack>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </SectionContainer>
  )
}

