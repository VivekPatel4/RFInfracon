import type { Metadata } from 'next'
import TermsConditionsClient from './TermsConditionsClient'

export const metadata: Metadata = {
    title: 'Terms & Conditions - Ridhish Factory Infracon',
    description: 'Terms & Conditions for Ridhish Factory Infracon. Read our usage terms for services related to PEB steel buildings and industrial construction.',
}

const TermsConditions = () => {
    return <TermsConditionsClient />
}

export default TermsConditions