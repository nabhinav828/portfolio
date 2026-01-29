import { Alert, Button, Stack, Typography } from '@mui/material'
import EmailIcon from '@mui/icons-material/Email'
import { SectionContainer } from '../components/SectionContainer'
import { profile } from '../data/profile'

export function ContactSection() {
  const email = profile.contactEmail

  return (
    <SectionContainer
      id="contact"
      title="Contact"
      subtitle="Want to collaborate or discuss an opportunity? Reach out."
    >
      <Stack spacing={2}>
        {email ? (
          <Button
            variant="contained"
            size="large"
            startIcon={<EmailIcon />}
            href={`mailto:${email}`}
            sx={{ alignSelf: 'flex-start', textTransform: 'none' }}
          >
            {email}
          </Button>
        ) : (
          <Alert severity="info">Add your email in `src/data/profile.ts` to enable the contact CTA.</Alert>
        )}
        <Typography variant="body2" color="text.secondary">
          Built with React, Material UI, Firebase Hosting, and GitHub Actions.
        </Typography>
      </Stack>
    </SectionContainer>
  )
}

