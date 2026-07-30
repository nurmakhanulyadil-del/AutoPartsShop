import {NextResponse} from 'next/server'; import {auth} from '@/auth';
export async function POST(){const session=await auth();if(!session?.user)return NextResponse.json({error:'Unauthorized'},{status:401});return NextResponse.json({error:'Configure a storage provider (S3, Cloudinary, or Vercel Blob) for production uploads.'},{status:501})}
