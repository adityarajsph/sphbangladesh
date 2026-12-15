export default function manifest() {
  return {
    name: 'SPH Bangladesh - Study Palace Hub',
    short_name: 'SPH Bangladesh',
    description:
      'Bangladesh counselling desk of Study Palace Hub for MBBS abroad in Russia, Kyrgyzstan, Kazakhstan, Uzbekistan, and Georgia.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B1B3F',
    theme_color: '#00923F',
    icons: [
      {
        src: '/logo/sph-icon.png',
        sizes: '512x512',
        type: 'image/png',
      },
      {
        src: '/logo/sph-icon.png',
        sizes: '192x192',
        type: 'image/png',
      },
    ],
  };
}
