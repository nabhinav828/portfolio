import * as React from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Box,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Container,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'

export type NavItem = { id: string; label: string }

export type NavbarProps = {
  title: string
  items: NavItem[]
  mode: 'light' | 'dark'
  onToggleMode: () => void
}

function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export function Navbar({ title, items, mode, onToggleMode }: NavbarProps) {
  const [open, setOpen] = React.useState(false)

  return (
    <AppBar
      position="sticky"
      elevation={0}
      color="transparent"
      sx={{
        borderBottom: (t) => `1px solid ${t.palette.divider}`,
        backgroundColor: (t) =>
          t.palette.mode === 'dark' ? 'rgba(18,18,18,0.72)' : 'rgba(255,255,255,0.72)',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ py: 0.75 }}>
          <IconButton
            edge="start"
            onClick={() => setOpen(true)}
            sx={{ mr: 1, display: { xs: 'inline-flex', md: 'none' } }}
            aria-label="Open navigation"
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h6"
            component="button"
            onClick={() => scrollToId('home')}
            sx={{
              border: 0,
              background: 'transparent',
              p: 0,
              cursor: 'pointer',
              fontWeight: 800,
              letterSpacing: 0.2,
              color: 'text.primary',
            }}
          >
            {title}
          </Typography>

          <Box sx={{ flex: 1 }} />

          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {items.map((item) => (
              <Button
                key={item.id}
                color="inherit"
                onClick={() => scrollToId(item.id)}
                sx={{ textTransform: 'none' }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          <IconButton onClick={onToggleMode} sx={{ ml: 1 }} aria-label="Toggle color mode">
            {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
        </Toolbar>
      </Container>

      <Drawer anchor="left" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 280, pt: 1 }}>
          <Typography sx={{ px: 2, py: 1.5, fontWeight: 800 }}>{title}</Typography>
          <List>
            {items.map((item) => (
              <ListItemButton
                key={item.id}
                onClick={() => {
                  setOpen(false)
                  scrollToId(item.id)
                }}
              >
                <ListItemText primary={item.label} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  )
}
