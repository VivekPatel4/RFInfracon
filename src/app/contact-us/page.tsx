import type { Metadata } from 'next'
import ContactClient from './ContactClient'
import { GetSeoByPage } from '@/axios/AxiosConfig'

export async function generateMetadata(): Promise<Metadata> {
    const seo = await GetSeoByPage('contact-us')

    if (!seo) {
        return {
            title: 'Contact Us | RFInfracon',
            description: 'Get in touch with us.',
        }
    }

    return {
        title: seo.title,
        description: seo.description,
        keywords: seo.keywords,
    }
}

export default function Page() {
    return <ContactClient />
}
