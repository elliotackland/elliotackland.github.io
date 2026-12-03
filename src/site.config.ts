// Edit these before publishing.
export const site = {
  name: 'Elliot Ackland',
  role: 'Design systems architect',
  location: 'Valencia',
  email: 'elliotackland@gmail.com',
  linkedin: 'https://www.linkedin.com/in/elliot-ackland/',
  github: 'https://github.com/elliotackland',
};

const preview = import.meta.env.PREVIEW === '1' || process.env.PREVIEW === '1';

/** Internal link that works both on Vercel and in a static preview. */
export function href(path: string) {
  if (!preview || path === '/' || path.startsWith('#')) return path === '/' && preview ? '/index.html' : path;
  const [p, hash] = path.split('#');
  return `${p.replace(/\/$/, '')}.html${hash ? '#' + hash : ''}`;
}
