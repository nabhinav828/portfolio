import { Typography, Stack } from '@mui/material'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function AboutSection() {
  return (
    <SectionContainer id="about" title="About" subtitle="A quick snapshot of who I am and what I do.">
      <Stack spacing={2}>
        {(profile.about?.length ? profile.about : [profile.summary]).map((p, idx) => (
          <Typography key={idx} variant="body1" sx={{ fontSize: 16, maxWidth: 900 }}>
            {p}
          </Typography>
        ))}
      </Stack>
    </SectionContainer>
  )
}

