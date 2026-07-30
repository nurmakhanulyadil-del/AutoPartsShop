import './globals.css'; import type {Metadata} from 'next';
export const metadata:Metadata={metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),title:{default:'TechParts — запчасти для техники',template:'%s | TechParts'},description:'Надёжные запчасти для бытового и промышленного оборудования.',openGraph:{type:'website',siteName:'TechParts',locale:'ru_KZ'},robots:{index:true,follow:true}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html suppressHydrationWarning><body>{children}</body></html>}
