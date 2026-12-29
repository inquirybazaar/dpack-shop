import React from 'react'
import Inquiry from './Inquiry'
import AdvertisingMarquee from './AdvertisingMarquee'
import InquiryNavbar from './InquiryNavbar'

export default function page() {
    return (
        <>
            <AdvertisingMarquee />
            <InquiryNavbar />
            <Inquiry />
        </>
    )
}
