import Link from 'next/link';
import Image from 'next/image';

export default function Logo({
    className = '',
    inverted = false,
    priority = false,
}: {
    className?: string;
    inverted?: boolean;
    priority?: boolean;
}) {
    return (
        <Link href='/' className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
            <Image
                src='/logo-icon.png'
                alt=''
                width={32}
                height={32}
                className='h-8 w-8 shrink-0'
                priority={priority}
            />
            <span className='inline-flex items-baseline gap-1.5'>
                <span className={inverted ? 'text-cream' : 'text-brand-700'}>La Vitae</span>
                {/* <span className={inverted ? "text-gold-400" : "text-gold-600"}>Feeds</span> */}
            </span>
        </Link>
    );
}

