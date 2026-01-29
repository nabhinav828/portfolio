import { Container, type ContainerProps, Typography, Box } from '@mui/material'

export type SectionContainerProps = {
  id: string
  title: string
  subtitle?: string
  children: React.ReactNode
  containerProps?: ContainerProps
}

export function SectionContainer({ id, title, subtitle, children, containerProps }: SectionContainerProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        scrollMarginTop: { xs: 72, sm: 80 },
        py: { xs: 8, sm: 10 },
      }}
    >
      <Container maxWidth="lg" {...containerProps}>
        <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
          {title}
        </Typography>
        {subtitle ? (
          <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 900 }}>
            {subtitle}
          </Typography>
        ) : null}
        <Box sx={{ mt: 4 }}>{children}</Box>
      </Container>
    </Box>
  )
}

