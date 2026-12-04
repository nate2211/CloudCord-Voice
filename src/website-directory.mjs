// Central catalog: update URLs here to change both the React page and crawler fallback.
export const directoryTitle = 'Our Websites & Creator Network';
export const directoryDescription = 'Explore Cloud-Cord websites for music production, audio mastering, video, images, productivity, clothing resale, gaming, and creator equipment.';
export const depopUrl = 'https://www.depop.com/unusualsuspectsclothing/';
export const amazonTag = 'thelab030-20';
export const categories = ['All websites', 'Creative tools', 'Clothing & resale', 'Technology & games'];
export const websites = [
    { name: 'MusicStudioLab', category: 'Creative tools', url: 'https://musicstudiolab.com/', mark: 'MS', description: 'Music production workflows, studio tools and resources for independent artists.' },
    { name: 'AudioMasterLab', category: 'Creative tools', url: 'https://audiomasterlab.com/', mark: 'AM', description: 'Browser-based audio mastering, listening and sound visualization tools for musicians and producers.' },
    { name: 'VideoMasterLab', category: 'Creative tools', url: 'https://videomasterlab.cloud-cord.com/', mark: 'VM', description: 'Video playback, media workflows and video-related utilities.' },
    { name: 'ImageMasterLab', category: 'Creative tools', url: 'https://imagemasterlab.com/', mark: 'IM', description: 'Image editing and visual creation tools for everyday creative work.' },
    { name: 'Unusual Suspects Music', category: 'Creative tools', url: 'https://unusualsuspectsmusic.cloud-cord.com/', mark: 'UM', description: 'Independent hip-hop production, beats, music promotion and producer resources.' },
    { name: 'Unusual Suspects Clothing', category: 'Clothing & resale', url: '', mark: 'UC', description: 'Clothing sourcing, garment submissions, designer collecting and independent resale. The standalone intake site address is pending confirmation.', alternateUrl: depopUrl, alternateLabel: 'Explore clothing on Depop' },
    { name: 'Unusual Suspects Clothing Store', category: 'Clothing & resale', url: 'https://unusualsuspectsclothingstore.cloud-cord.com/', mark: 'US', description: 'Shop curated clothing, graphic pieces and secondhand finds through the independent storefront.' },
    { name: 'ResaleMasterLab', category: 'Clothing & resale', url: 'https://resalemasterlab.cloud-cord.com/', mark: 'RM', description: 'Resources and software for resellers, secondhand sourcing and clothing workflows.' },
    { name: 'SuiteOfficeLab', category: 'Technology & games', url: 'https://suiteofficelab.com/', mark: 'SO', description: 'Browser-based office and productivity utilities for document and everyday work.' },
    { name: 'VoxelFrontier', category: 'Technology & games', url: 'https://voxelfrontier.cloud-cord.com/', mark: 'VF', description: 'An independent voxel game project exploring block-based worlds and interactive gameplay.' },
    { name: 'Cloud-Cord Voice', category: 'Technology & games', url: 'https://cloud-cord.com/', mark: 'CC', description: 'Browser voice rooms, technical support, VoIP, cloud infrastructure and automation projects.' },
    { name: 'Cloud-Cord Production', category: 'Creative tools', url: 'https://production.cloud-cord.com/', mark: 'CP', description: 'Production equipment and studio gear discovery, including affiliate shopping resources.' },
];
export const gearCategories = [
    { name: 'Studio microphones', query: 'studio recording microphone', description: 'Explore vocal and instrument recording microphones.' },
    { name: 'Audio interfaces', query: 'USB audio interface recording', description: 'Connect microphones and instruments to your computer.' },
    { name: 'Studio headphones', query: 'studio monitoring headphones', description: 'Monitor recordings and mixes while working.' },
    { name: 'MIDI controllers', query: 'MIDI keyboard controller', description: 'Play virtual instruments and build musical ideas.' },
    { name: 'Studio monitors', query: 'studio monitor speakers', description: 'Compare speakers designed for production and mixing.' },
    { name: 'Clothing resale supplies', query: 'clothing resale shipping supplies measuring tape', description: 'Find measuring, packing and shipping supplies for resale.' },
    { name: 'Computer accessories', query: 'computer workstation accessories', description: 'Explore accessories for creative work and development.' },
];
export const affiliateLinks = ['4oYIX1z','4yhgVma','3RfNCzy','4y7BEJ8','4wnu6A6','4ws9V4e','3T04NFP','4p0jkNL','44dkAn9','4gjeusO','4f0v525','4gSRjph','4bpTT2r','4eGnbvU'].map((code, i) => ({ name: `Saved gear link ${i + 1}`, url: `https://amzn.to/${code}` }));
export function amazonSearch(query) { return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${amazonTag}`; }
