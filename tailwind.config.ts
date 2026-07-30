import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'], theme: { extend: { colors: { ink: '#172033', brand: '#315b9d', mist: '#f5f7fb' }, boxShadow: { soft: '0 16px 45px rgba(20,37,63,.08)' } } }, plugins: [] } satisfies Config;
