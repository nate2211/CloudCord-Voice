import './App.css';
import { NavLink, Routes, Route } from 'react-router-dom';

import {
    AppBar,
    Box,
    Button,
    Container,
    Stack,
    Toolbar,
    Typography,
} from '@mui/material';

import {
    Code,
    Language,
    HeadsetMic,
    HomeRounded,
    InfoRounded,
    MiscellaneousServicesRounded,
    MailRounded,
    PhoneInTalk,
} from '@mui/icons-material';

import Home from './pages/home';
import About from './pages/about';
import Services from './pages/services';
import Contact from './pages/contact';
import Projects from './pages/projects';
import Voice from './pages/voice';
import Websites from './pages/websites';
import { depopUrl } from './website-directory.mjs';

const navLinks = [
    {
        label: 'Home',
        href: '/',
        icon: <HomeRounded />,
        end: true,
    },
    {
        label: 'About',
        href: '/about',
        icon: <InfoRounded />,
    },
    {
        label: 'Services',
        href: '/services',
        icon: <MiscellaneousServicesRounded />,
    },
    {
        label: 'Projects',
        href: '/projects',
        icon: <Code />,
    },
    {
        label: 'Websites',
        href: '/websites',
        icon: <Language />,
    },
    {
        label: 'Voice Call',
        href: '/voice-call',
        icon: <PhoneInTalk />,
    },
    {
        label: 'Contact',
        href: '/contact',
        icon: <MailRounded />,
    },
];

function NotFound() {
    return (
        <Container maxWidth="md" sx={{ py: 14, textAlign: 'center' }}>
            <Typography variant="h1" sx={{ fontWeight: 950 }}>
                404
            </Typography>

            <Typography variant="h5" color="text.secondary" sx={{ mb: 3 }}>
                This page does not exist.
            </Typography>

            <Button component={NavLink} to="/" reloadDocument variant="contained" size="large">
                Return Home
            </Button>
        </Container>
    );
}

function App() {
    return (
        <Box className="cloudcord-app">
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: 'rgba(8, 11, 20, 0.9)',
                    backdropFilter: 'blur(16px)',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
            >
                <Container maxWidth="xl">
                    <Toolbar
                        disableGutters
                        sx={{
                            minHeight: { xs: 66, md: 72 },
                            gap: 2,
                        }}
                    >
                        <Stack
                            component={NavLink}
                            to="/"
                            reloadDocument
                            direction="row"
                            alignItems="center"
                            spacing={1.25}
                            sx={{
                                flexGrow: 1,
                                textDecoration: 'none',
                                color: 'inherit',
                                minWidth: 0,
                            }}
                        >
                            <Box
                                sx={{
                                    width: 42,
                                    height: 42,
                                    borderRadius: 2.5,
                                    display: 'grid',
                                    placeItems: 'center',
                                    bgcolor: 'primary.main',
                                    color: 'primary.contrastText',
                                    boxShadow: '0 0 26px rgba(124,77,255,0.38)',
                                    flexShrink: 0,
                                }}
                            >
                                <HeadsetMic />
                            </Box>

                            <Box sx={{ minWidth: 0 }}>
                                <Typography
                                    variant="h6"
                                    sx={{
                                        fontWeight: 950,
                                        lineHeight: 1,
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    CloudCord Voice
                                </Typography>

                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{
                                        display: { xs: 'none', sm: 'block' },
                                        whiteSpace: 'nowrap',
                                    }}
                                >
                                    VoIP • AWS • Support • Automation
                                </Typography>
                            </Box>
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={0.75}
                            sx={{
                                display: { xs: 'none', lg: 'flex' },
                                alignItems: 'center',
                            }}
                        >
                            {navLinks.map((link) => (
                                <Button
                                    key={link.label}
                                    component={NavLink}
                                    to={link.href}
                                    reloadDocument
                                    end={link.end}
                                    startIcon={link.icon}
                                    color="inherit"
                                    sx={{
                                        borderRadius: 2,
                                        px: 1.35,
                                        minHeight: 42,
                                        color: 'text.secondary',
                                        fontWeight: 850,
                                        '&:hover': {
                                            color: 'text.primary',
                                            bgcolor: 'rgba(255,255,255,0.06)',
                                        },
                                        '&.active': {
                                            bgcolor: 'primary.main',
                                            color: 'primary.contrastText',
                                        },
                                    }}
                                >
                                    {link.label}
                                </Button>
                            ))}
                        </Stack>
                    </Toolbar>

                    <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{
                            display: { xs: 'flex', lg: 'none' },
                            overflowX: 'auto',
                            pb: 1.25,
                            scrollbarWidth: 'none',
                            '&::-webkit-scrollbar': {
                                display: 'none',
                            },
                        }}
                    >
                        {navLinks.map((link) => (
                            <Button
                                key={link.label}
                                component={NavLink}
                                to={link.href}
                                reloadDocument
                                end={link.end}
                                startIcon={link.icon}
                                color="inherit"
                                size="small"
                                sx={{
                                    borderRadius: 2,
                                    px: 1.25,
                                    flexShrink: 0,
                                    color: 'text.secondary',
                                    fontWeight: 850,
                                    '&:hover': {
                                        color: 'text.primary',
                                        bgcolor: 'rgba(255,255,255,0.06)',
                                    },
                                    '&.active': {
                                        bgcolor: 'primary.main',
                                        color: 'primary.contrastText',
                                    },
                                }}
                            >
                                {link.label}
                            </Button>
                        ))}
                    </Stack>
                </Container>
            </AppBar>

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/services" element={<Services />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/websites" element={<Websites />} />
                <Route path="/voice-call" element={<Voice />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
            <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', py: 4 }}>
                <Container maxWidth="xl">
                    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }} flexWrap="wrap">
                        <Typography color="text.secondary">CloudCord Voice</Typography>
                        <Button href="/websites" color="inherit">Our websites</Button>
                        <Button href={depopUrl} target="_blank" rel="noopener noreferrer" color="inherit">Unusual Suspects Clothing on Depop</Button>
                        <Button href="/guides" color="inherit">Technical guides</Button>
                        <Button href="/privacy" color="inherit">Privacy & advertising</Button>
                        <Button href="/terms" color="inherit">Terms of use</Button>
                        <Button href="/contact" color="inherit">Contact</Button>
                    </Stack>
                </Container>
            </Box>
        </Box>
    );
}

export default App;