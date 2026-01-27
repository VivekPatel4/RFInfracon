import React from 'react'
import type { Metadata } from 'next'
import PrivacyPolicyClient from './PrivacyPolicyClient'

export const metadata: Metadata = {
    title: 'Privacy Policy - Ridhish Factory Infracon',
    description: 'Privacy Policy of Ridhish Factory Infracon. Learn how we collect, use, and protect your information.',
}

const PrivacyPolicy = () => {
    return <PrivacyPolicyClient />
}

export default PrivacyPolicy