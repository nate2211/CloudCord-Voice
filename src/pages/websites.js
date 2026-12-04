import { useState } from 'react';
import { Box, Button, Card, CardContent, Chip, Container, Divider, Paper, Stack, TextField, Typography } from '@mui/material';
import { ArrowOutward, Code, Language, ShoppingBag, Search } from '@mui/icons-material';
import { Helmet } from 'react-helmet-async';
import { websites, categories, directoryTitle, directoryDescription, depopUrl, gearCategories, affiliateLinks, amazonSearch } from '../website-directory.mjs';

const external = { target: '_blank', rel: 'noopener noreferrer' };
const sponsored = { target: '_blank', rel: 'sponsored noopener noreferrer' };
const columns = { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(3,minmax(0,1fr))' };

export default function Websites() {
    const [category, setCategory] = useState(categories[0]);
    const [search, setSearch] = useState('');
    const visible = websites.filter(site => (category === categories[0] || site.category === category) && `${site.name} ${site.description} ${site.category}`.toLowerCase().includes(search.trim().toLowerCase()));
    return <Box component="main" id="websites-main">
        <Helmet>
            <title>{directoryTitle} | CloudCord Voice</title>
            <meta name="description" content={directoryDescription} />
            <link rel="canonical" href="https://cloud-cord.com/websites" />
            <meta property="og:title" content={`${directoryTitle} | CloudCord Voice`} />
            <meta property="og:description" content={directoryDescription} />
            <meta property="og:url" content="https://cloud-cord.com/websites" />
            <meta name="twitter:title" content={directoryTitle} />
            <meta name="twitter:description" content={directoryDescription} />
        </Helmet>
        <Container maxWidth="xl" sx={{ pt: { xs: 6, md: 9 }, pb: 6 }}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, border: '1px solid', borderColor: 'divider', background: 'linear-gradient(125deg, #222039, #171923 65%, #12252e)', borderRadius: 5 }}>
                <Stack spacing={2} alignItems="flex-start">
                    <Chip icon={<Language />} label="THE CLOUD-CORD NETWORK" color="primary" />
                    <Typography component="h1" variant="h2" sx={{ fontSize: { xs: '2.4rem', md: '3.8rem' }, fontWeight: 900, maxWidth: 850 }}>{directoryTitle}</Typography>
                    <Typography color="text.secondary" sx={{ maxWidth: 760, lineHeight: 1.8, fontSize: '1.08rem' }}>Explore the independent websites, creative software, clothing projects and technical experiments developed across our network. Find tools for your next project, discover our resale work, or explore studio equipment.</Typography>
                    <Stack direction="row" gap={1} flexWrap="wrap">
                        <Button href="#website-list" variant="contained">Explore websites</Button>
                        <Button href="#affiliate-gear" variant="outlined">Browse gear</Button>
                        <Button href="#creator" color="inherit">Meet the creator</Button>
                    </Stack>
                </Stack>
            </Paper>
            <Box component="section" id="website-list" aria-labelledby="sites-heading" sx={{ mt: 6, scrollMarginTop: 145 }}>
                <Typography id="sites-heading" component="h2" variant="h4" sx={{ mb: 1 }}>Explore our websites</Typography>
                <Typography color="text.secondary" sx={{ mb: 3 }}>Find a project by name or browse by category.</Typography>
                <Stack direction={{ xs: 'column', md: 'row' }} gap={2} alignItems={{ md: 'center' }} sx={{ mb: 3 }}>
                    <Box sx={{ maxWidth: { md: 350 }, flex: 1 }}><TextField size="small" label="Search websites" value={search} onChange={e => setSearch(e.target.value)} InputProps={{ startAdornment: <Search sx={{ mr: 1, color: 'text.secondary' }} /> }} /></Box>
                    <Stack direction="row" flexWrap="wrap" gap={1}>{categories.map(item => <Chip key={item} label={item} clickable onClick={() => setCategory(item)} aria-pressed={category === item} color={category === item ? 'primary' : 'default'} variant={category === item ? 'filled' : 'outlined'} />)}</Stack>
                </Stack>
                <Typography role="status" variant="body2" color="text.secondary" sx={{ mb: 2 }}>{visible.length} of {websites.length} websites</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: columns, gap: 2 }}>
                    {visible.map(site => <Card key={site.name} component="article" sx={{ display: 'flex', flexDirection: 'column', borderRadius: 3, transition: 'border-color .2s', '&:hover': { borderColor: 'primary.main' } }}>
                        <CardContent sx={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 1.5, p: 3 }}>
                            <Stack direction="row" alignItems="center" gap={1.5}><Box aria-hidden="true" sx={{ width: 48, height: 48, borderRadius: 2, bgcolor: 'rgba(124,77,255,.18)', color: '#c7b7ff', display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0 }}>{site.mark}</Box><Box><Typography component="h3" variant="h6" sx={{ lineHeight: 1.25 }}>{site.name}</Typography><Typography variant="caption" color="text.secondary">{site.category}</Typography></Box></Stack>
                            <Typography color="text.secondary" sx={{ flex: 1, lineHeight: 1.7 }}>{site.description}</Typography>
                            {site.url ? <><Typography variant="caption" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>{new URL(site.url).hostname}</Typography><Button href={site.url} {...external} variant="outlined" endIcon={<ArrowOutward />} aria-label={`Visit ${site.name}`}>Visit website</Button></> : site.alternateUrl ? <Button href={site.alternateUrl} {...external} variant="outlined" endIcon={<ArrowOutward />}>{site.alternateLabel}</Button> : <Typography variant="body2" color="text.secondary">Website address not yet listed</Typography>}
                        </CardContent>
                    </Card>)}
                </Box>
                {!visible.length && <Paper sx={{ p: 4, textAlign: 'center' }}><Typography>No matching websites.</Typography><Button onClick={() => { setSearch(''); setCategory(categories[0]); }}>Clear filters</Button></Paper>}
            </Box>
            <Divider sx={{ my: 6 }} />
            <Box component="section" id="affiliate-gear" aria-labelledby="gear-heading" sx={{ scrollMarginTop: 145 }}>
                <Typography component="h2" id="gear-heading" variant="h4" sx={{ mb: 1 }}>Studio gear & creator equipment</Typography>
                <Typography color="text.secondary" sx={{ mb: 2 }}>Discover equipment for recording, production, coding and clothing resale. Prices and availability are shown by Amazon.</Typography>
                <Paper variant="outlined" sx={{ p: 2, mb: 3 }}><Typography variant="body2">As an Amazon Associate I earn from qualifying purchases. Links in this section are paid affiliate links; we may earn a commission if you purchase through them.</Typography></Paper>
                <Box sx={{ display: 'grid', gridTemplateColumns: columns, gap: 2 }}>
                    {gearCategories.map(gear => <Paper key={gear.name} variant="outlined" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}><Typography component="h3" variant="h6">{gear.name}</Typography><Typography color="text.secondary" sx={{ flex: 1 }}>{gear.description}</Typography><Button href={amazonSearch(gear.query)} {...sponsored} endIcon={<ArrowOutward />} variant="outlined" aria-label={`Shop ${gear.name} on Amazon`}>Shop on Amazon (paid link)</Button></Paper>)}
                </Box>
                <Paper variant="outlined" sx={{ p: { xs: 2, md: 3 }, mt: 3 }}>
                    <Typography component="h3" variant="h6" sx={{ mb: 1 }}>Previously saved Amazon gear links</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Original affiliate links from our equipment catalog. Open Amazon to see the current product details; individual product names have not been verified.</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(4,minmax(0,1fr))' }, gap: 1 }}>{affiliateLinks.map(link => <Button key={link.url} href={link.url} {...sponsored} endIcon={<ArrowOutward />} variant="outlined">{link.name} (paid link)</Button>)}</Box>
                </Paper>
                <Button href="https://production.cloud-cord.com/" {...external} endIcon={<ArrowOutward />} sx={{ mt: 2 }}>Explore Cloud-Cord Production</Button>
            </Box>
            <Divider sx={{ my: 6 }} />
            <Paper component="section" id="creator" aria-labelledby="creator-heading" elevation={0} sx={{ p: { xs: 3, md: 5 }, border: '1px solid', borderColor: 'divider', borderRadius: 4, scrollMarginTop: 145 }}>
                <Stack direction={{ xs: 'column', md: 'row' }} gap={3} alignItems={{ md: 'center' }}>
                    <Box aria-hidden="true" sx={{ width: 100, height: 100, flexShrink: 0, borderRadius: 4, bgcolor: '#242039', display: 'grid', placeItems: 'center', fontSize: '2rem', fontWeight: 900, color: '#c7b7ff' }}>US</Box>
                    <Stack spacing={1.5} sx={{ flex: 1 }}><Typography variant="overline" color="secondary.main">CREATOR SPOTLIGHT</Typography><Typography component="h2" id="creator-heading" variant="h4">Unusual Suspects Clothing</Typography><Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>An independent clothing reseller, collector and coder working with Cloud-Cord. His interests bring together designer clothing, vintage and graphic garments, secondhand sourcing, and software development. Explore his curated clothing finds on Depop or discover the creative and technical websites he works on across the Cloud-Cord network.</Typography><Typography variant="body2" color="text.secondary">@unusualsuspectsclothing on Depop</Typography><Stack direction="row" gap={1} flexWrap="wrap"><Button href={depopUrl} {...external} variant="contained" startIcon={<ShoppingBag />} endIcon={<ArrowOutward />}>Shop his Depop</Button><Button href="https://unusualsuspectsclothingstore.cloud-cord.com/" {...external} variant="outlined">Visit clothing store</Button><Button href="https://github.com/nate2211" {...external} startIcon={<Code />}>Explore code</Button></Stack></Stack>
                </Stack>
            </Paper>
        </Container>
    </Box>;
}
