import { Card, CardContent, Chip, Stack, Typography } from '@mui/material'
import Grid from '@mui/material/Grid'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function SkillsSection() {
  return (
    <SectionContainer
      id="skills"
      title="Skills"
      subtitle="Tools and technologies I use to ship reliable, maintainable software."
    >
      <Grid container spacing={2.5}>
        {profile.skills.map((g) => (
          <Grid key={g.group} size={{ xs: 12, md: 6 }}>
            <Card variant="outlined">
              <CardContent>
                <Stack spacing={1.5}>
                  <Typography variant="h6" sx={{ fontWeight: 800 }}>
                    {g.group}
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }}>
                    {g.skills.map((s) => (
                      <Chip key={s} label={s} />
                    ))}
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </SectionContainer>
  )
}

