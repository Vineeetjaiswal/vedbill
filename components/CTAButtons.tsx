'use client';
import { useRouter } from "next/navigation";
export default function CTAButtons() {
    const { push } = useRouter()
    return (
        <>
            <button className="primary-btn download-trigger" onClick={() => push('contact')}>Contact Us</button>
            <button className="secondary-btn download-trigger" onClick={() => push('pricing')}>Start Free Trial</button>
        </>
    );
} 