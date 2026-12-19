import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import site from '../../siteInfo';

const legalLinks = [
    { to: '/privacy-policy', label: 'Privacy Policy' },
    { to: '/terms-and-conditions', label: 'Terms & Conditions' },
    { to: '/refund-policy', label: 'Cancellation & Refund' },
    { to: '/shipping-policy', label: 'Shipping & Delivery' },
    { to: '/contact', label: 'Contact Us' },
];

const Section = ({ title, children }) => (
    <section className='mt-10'>
        <h2 className='text-2xl font-semibold text-heading dark:text-heading2'>{title}</h2>
        <div className='mt-3 space-y-3 text-base leading-relaxed text-Description dark:text-Description2'>{children}</div>
    </section>
);

Section.propTypes = {
    title: PropTypes.string.isRequired,
    children: PropTypes.node,
};

const ContactBlock = () => (
    <ul className='list-none space-y-1'>
        <li><span className='font-semibold'>Business name:</span> {site.legalName}</li>
        <li><span className='font-semibold'>Address:</span> {site.address}</li>
        <li><span className='font-semibold'>Email:</span> <a className='text-primary underline' href={`mailto:${site.email}`}>{site.email}</a></li>
        <li><span className='font-semibold'>Phone:</span> <a className='text-primary underline' href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>
        <li><span className='font-semibold'>Support hours:</span> {site.supportHours}</li>
    </ul>
);

const LegalLayout = ({ title, intro, children }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [title]);

    return (
        <div className='bg-white dark:bg-dark'>
            <Helmet>
                <title>{title} | {site.brandName}</title>
            </Helmet>
            <div className='bg-secondary dark:bg-[#2A0A1C] py-14 md:py-20 px-4 text-center'>
                <h1 className='text-3xl md:text-5xl font-bold text-heading dark:text-heading2'>{title}</h1>
                <p className='mt-4 max-w-2xl mx-auto text-Description dark:text-Description2'>{intro}</p>
                <p className='mt-2 text-sm text-dp'>Last updated: {site.lastUpdated}</p>
            </div>
            <div className='max-w-4xl mx-auto px-5 md:px-8 py-10 md:py-14'>
                {children}
                <Section title='Contact Us'>
                    <p>For any questions about this policy, please contact us:</p>
                    <ContactBlock />
                </Section>
                <div className='mt-14 pt-6 border-t border-Description2 dark:border-[#831843] flex flex-wrap gap-x-6 gap-y-2 text-sm'>
                    {legalLinks.map(l => (
                        <Link key={l.to} to={l.to} className='text-primary hover:underline'>{l.label}</Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

LegalLayout.propTypes = {
    title: PropTypes.string.isRequired,
    intro: PropTypes.string,
    children: PropTypes.node,
};

export const PrivacyPolicy = () => (
    <LegalLayout
        title='Privacy Policy'
        intro={`How ${site.brandName} (${site.website}) collects, uses and protects your personal information.`}
    >
        <Section title='1. Introduction'>
            <p>{site.legalName} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the matrimonial platform {site.brandName} at {site.websiteUrl}. This Privacy Policy explains how we handle your information when you use our website and services. By using the website, you agree to this policy. It is published in accordance with the Information Technology Act, 2000 and the rules made under it, and the Digital Personal Data Protection Act, 2023.</p>
        </Section>
        <Section title='2. Information We Collect'>
            <ul className='list-disc pl-6 space-y-1'>
                <li><span className='font-semibold'>Account information:</span> name, email address, password (stored in encrypted form by our authentication provider) and profile photo.</li>
                <li><span className='font-semibold'>Biodata information:</span> details you choose to add to your matrimonial profile, such as gender, date of birth, height, weight, occupation, race/community, parents&apos; names, permanent and present address, expected partner preferences, mobile number and photographs.</li>
                <li><span className='font-semibold'>Payment information:</span> when you make a payment, it is processed by our payment partner (such as Razorpay). We do not store your card, UPI or bank details on our servers; we only receive the transaction reference and status.</li>
                <li><span className='font-semibold'>Usage information:</span> device, browser, IP address, pages visited and similar technical data collected automatically, including through cookies and local storage.</li>
            </ul>
        </Section>
        <Section title='3. How We Use Your Information'>
            <ul className='list-disc pl-6 space-y-1'>
                <li>To create and manage your account and biodata profile.</li>
                <li>To show your profile to other members and help you find suitable matches.</li>
                <li>To process premium memberships, contact requests and payments.</li>
                <li>To verify profiles, prevent fraud and keep the platform safe.</li>
                <li>To respond to your queries and send service-related communication.</li>
                <li>To improve our website and services, and to meet legal obligations.</li>
            </ul>
        </Section>
        <Section title='4. Sharing of Information'>
            <p>Your biodata is visible to other registered members as part of the matchmaking service. Contact details (such as mobile number and email) are shared only with members whose contact request has been approved. We do not sell your personal information. We share data only with service providers who help us run the platform (hosting, authentication, payment processing), and with authorities when required by law.</p>
        </Section>
        <Section title='5. Cookies'>
            <p>We use cookies and browser local storage to keep you logged in, remember your preferences (such as dark mode) and understand how the website is used. You can disable cookies in your browser, but some features may not work properly.</p>
        </Section>
        <Section title='6. Data Security and Retention'>
            <p>We use reasonable technical and organisational measures, including encrypted connections (HTTPS), to protect your data. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security. We keep your data while your account is active and as needed to meet legal, accounting or dispute-resolution requirements.</p>
        </Section>
        <Section title='7. Your Rights'>
            <p>You can access, correct or update your biodata from your dashboard at any time. You may request deletion of your account and personal data, or withdraw consent, by emailing us at {site.email}. We will respond within a reasonable time as required by law.</p>
        </Section>
        <Section title='8. Eligibility'>
            <p>Our services are meant only for persons who are of legal marriageable age under Indian law (21 years for men and 18 years for women). We do not knowingly collect data from minors.</p>
        </Section>
        <Section title='9. Grievance Officer'>
            <p>In accordance with the Information Technology Act, 2000, any grievance about the processing of your information can be sent to our {site.grievanceOfficer} at {site.email}. We will acknowledge your complaint within 24 hours and try to resolve it within 15 days.</p>
        </Section>
        <Section title='10. Changes to This Policy'>
            <p>We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new &quot;Last updated&quot; date.</p>
        </Section>
    </LegalLayout>
);

export const TermsAndConditions = () => (
    <LegalLayout
        title='Terms & Conditions'
        intro={`The terms that apply when you use ${site.brandName} (${site.website}).`}
    >
        <Section title='1. Acceptance of Terms'>
            <p>These Terms &amp; Conditions are an agreement between you and {site.legalName}, the operator of {site.websiteUrl}. By registering on or using the website, you agree to these terms, our Privacy Policy and our Cancellation &amp; Refund Policy. If you do not agree, please do not use the website.</p>
        </Section>
        <Section title='2. Our Service'>
            <p>{site.brandName} is an online matrimonial platform that lets members create biodata profiles, search other profiles, save favourites, request contact information and buy premium membership. We only provide a platform for introductions; we are not a marriage bureau and do not arrange marriages or guarantee any match.</p>
        </Section>
        <Section title='3. Eligibility'>
            <ul className='list-disc pl-6 space-y-1'>
                <li>You must be of legal marriageable age under Indian law (21 years for men, 18 years for women).</li>
                <li>You must be legally free to marry (unmarried, divorced, widowed or legally separated).</li>
                <li>You may register only for yourself, or for a family member with their consent.</li>
            </ul>
        </Section>
        <Section title='4. Your Account and Responsibilities'>
            <ul className='list-disc pl-6 space-y-1'>
                <li>You must provide true, accurate and complete information, and keep it up to date.</li>
                <li>You are responsible for keeping your login details confidential and for all activity under your account.</li>
                <li>You must not post false, misleading, obscene, defamatory or unlawful content, or anyone else&apos;s photos or details.</li>
                <li>You must not use the platform for dating, commercial promotion, harassment, fraud or any purpose other than finding a life partner.</li>
                <li>You must not misuse other members&apos; contact details or share them with third parties.</li>
            </ul>
        </Section>
        <Section title='5. Verification and Member Conduct'>
            <p>We may review profiles but cannot verify every detail members provide. You should make your own enquiries (family background, education, employment, health, etc.) before taking any decision. {site.legalName} is not responsible for the conduct of any member, online or offline.</p>
        </Section>
        <Section title='6. Paid Services and Payments'>
            <p>Some features, such as premium membership and access to members&apos; contact details, are paid. Prices are shown in Indian Rupees (INR) on the website before you pay and include applicable taxes unless stated otherwise. Payments are processed securely through our payment partner (such as Razorpay); we do not store your card, UPI or bank details. Refunds and cancellations are governed by our <Link className='text-primary underline' to='/refund-policy'>Cancellation &amp; Refund Policy</Link>.</p>
        </Section>
        <Section title='7. Suspension and Termination'>
            <p>We may suspend or delete any profile, without refund, if we believe it breaks these terms, contains false information or harms other members. You may delete your account at any time by contacting us.</p>
        </Section>
        <Section title='8. Intellectual Property'>
            <p>The website&apos;s design, logo, text and software belong to {site.legalName}. You keep ownership of the content you upload, but you give us permission to display it on the platform to provide the service.</p>
        </Section>
        <Section title='9. Limitation of Liability'>
            <p>The service is provided on an &quot;as is&quot; basis. To the extent permitted by law, {site.legalName} is not liable for any indirect or consequential loss, or for any loss arising from interactions between members. Our total liability for any claim is limited to the amount you paid us in the 3 months before the claim.</p>
        </Section>
        <Section title='10. Governing Law'>
            <p>These terms are governed by the laws of India. Any dispute will be subject to the exclusive jurisdiction of the courts at {site.jurisdiction}.</p>
        </Section>
        <Section title='11. Changes to These Terms'>
            <p>We may update these terms from time to time. Continued use of the website after changes are posted means you accept the updated terms.</p>
        </Section>
    </LegalLayout>
);

export const RefundPolicy = () => (
    <LegalLayout
        title='Cancellation & Refund Policy'
        intro={`When payments made on ${site.brandName} can be cancelled or refunded.`}
    >
        <Section title='1. Paid Services'>
            <p>{site.brandName} offers digital services such as premium membership and access to members&apos; contact details. These services are activated on your account soon after a successful payment.</p>
        </Section>
        <Section title='2. Cancellation'>
            <p>You can request cancellation of a payment within 24 hours of purchase, provided the service has not been used (for example, no contact details have been viewed and no premium feature has been used). To cancel, email us at {site.email} with your registered email address and payment/transaction ID.</p>
            <p>Once a contact request has been approved or premium features have been used, the order cannot be cancelled.</p>
        </Section>
        <Section title='3. Refunds'>
            <ul className='list-disc pl-6 space-y-1'>
                <li>Approved cancellations (as described above) receive a full refund.</li>
                <li>If you were charged but the service was not activated, or you were charged more than once for the same order, the extra or failed amount will be refunded in full.</li>
                <li>If a contact request is rejected or cannot be fulfilled by us, the amount paid for it will be refunded.</li>
                <li>No refund is given for services already delivered, for partial use of a membership, or for accounts suspended for breaking our Terms &amp; Conditions.</li>
            </ul>
        </Section>
        <Section title='4. Refund Timeline'>
            <p>Approved refunds are initiated within 5–7 working days and are credited to the original payment method (card, UPI, net banking or wallet). Depending on your bank, it may take a further 5–10 working days for the amount to show in your account.</p>
        </Section>
        <Section title='5. How to Request a Refund'>
            <p>Email {site.email} or call {site.phone} with your registered email, transaction ID, date of payment and reason for the request. We reply to all refund requests within 2 working days.</p>
        </Section>
    </LegalLayout>
);

export const ShippingPolicy = () => (
    <LegalLayout
        title='Shipping & Delivery Policy'
        intro={`How services bought on ${site.brandName} are delivered.`}
    >
        <Section title='1. Digital Services Only'>
            <p>{site.brandName} sells only digital services (premium membership and access to members&apos; contact details). We do not sell or ship any physical products, so no shipping charges apply.</p>
        </Section>
        <Section title='2. Delivery Timeline'>
            <ul className='list-disc pl-6 space-y-1'>
                <li><span className='font-semibold'>Premium membership:</span> activated on your account within 24 hours of successful payment (usually much sooner), after approval by our team.</li>
                <li><span className='font-semibold'>Contact requests:</span> contact details are shown in your dashboard under &quot;My Contact Requests&quot; once the request is approved, normally within 24–48 hours.</li>
            </ul>
            <p>A confirmation is shown on the website after payment, and the purchased service appears in your dashboard at {site.website}.</p>
        </Section>
        <Section title='3. Delays'>
            <p>If your service is not delivered within 48 hours of a successful payment, please contact us with your transaction ID. If we cannot deliver the service, you will receive a full refund as described in our <Link className='text-primary underline' to='/refund-policy'>Cancellation &amp; Refund Policy</Link>.</p>
        </Section>
    </LegalLayout>
);
