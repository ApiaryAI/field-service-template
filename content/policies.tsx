import Link from 'next/link';
import { PolicyContacts } from '../components/Policy';
import { company } from '../lib/content';

/* Website policies. They describe what this website actually does
   (form, hosting, email delivery, analytics). Update them, and `updated`, whenever that changes,
   and have them checked before launch: they are starting copy, not legal advice. */

/** The date shown at the top of each website policy. */
export const POLICY_UPDATED = '24 October 2026';


export const privacy = {
  title: 'Privacy',
  description: `How the ${company.name} website handles your information.`,
  eyebrow: 'Privacy',
  heading: 'Privacy policy',
  intro: 'What this website does with your information, in plain language.',
  Body: () => (
    <>
      <h2>1. Who we are</h2>
      <p>This website belongs to {company.name}. In this policy, “we” and “us” mean {company.name}.</p>

      <h2>2. Information you give us</h2>
      <p>The enquiry form on the <Link href="/contact/">Contact</Link> page and on each service page asks for your name, phone number, email (optional), suburb or address (optional), the service you are asking about, your message, up to four photos (optional) and (optionally) how you found us. Photos are resized in your browser and their location data is removed before sending. An enquiry from a service page names that page. You can review your details before sending. The form:</p>
      <ul>
        <li>checks your entries in your browser and on our server;</li>
        <li>when direct sending is available and you choose <em>Send enquiry</em>, sends those details through our Vercel-hosted endpoint and Resend email service to {company.email};</li>
        <li>also lets you open the details in your own email app or copy them. Those options only send an enquiry if you send the email yourself;</li>
        <li>does not add you to a mailing list or save your enquiry in a website database. Email copies and delivery records are handled by our email providers.</li>
      </ul>
      <p>We use your details to respond to your enquiry, arrange and carry out the work you ask for, and keep records of that work. We do not sell your information or use it for unrelated marketing. Resend, Vercel and mailbox providers process information to deliver and protect the enquiry service; processing may occur outside Australia. If you use your own email app, your email provider also handles that message under its terms.</p>

      <h2>3. Information collected automatically</h2>
      <ul>
        <li>If enabled, Vercel Web Analytics counts page views, enquiry steps and phone or email link taps to show us which pages are useful. It does not use cookies or identify you. Optional Speed Insights measures page performance. Neither tool receives what you type in the form or your contact details.</li>
        <li>We do not currently use cookie-based analytics or advertising pixels. If we add them (such as Google Analytics, PostHog, Meta Pixel or Google Ads), they will stay off until you accept them in the cookie preferences that will then appear on this website, and this policy will be updated. See <Link href="/cookies/">Cookies</Link>.</li>
        <li>No social media widgets.</li>
        <li>Fonts and images are served from this website. Vercel BotID runs a browser challenge for enquiry submissions and processes security signals to check for automated requests. Security scripts are proxied through this website.</li>
        <li>Like any website, our hosting provider may keep standard server logs (such as IP address, time, page requested and browser type) to run and secure the site.</li>
      </ul>

      <h2>4. Client names and logos</h2>
      <p>The client logos on our home page belong to their owners and come from each organisation’s own website. They are shown to illustrate who we work with and remain their owners’ trademarks.</p>

      <h2>5. Links to other websites</h2>
      <p>Links to email, phone or other websites open outside this site. Those services handle your information under their own policies.</p>

      <h2>6. Access, corrections and questions</h2>
      <p>To ask about information we hold about you, have it corrected, or raise a privacy concern, contact us:</p>
      <PolicyContacts />

      <h2>7. Changes</h2>
      <p>We will update this policy if the website changes how it handles information, for example if we add an online form that sends directly to us. The date at the top shows the latest version.</p>

      <h2>Privacy for our services</h2>
      <p>Our <Link href="/privacy-policy/">business privacy policy</Link> is also available.</p>
    </>
  ),
};


export const terms = {
  title: 'Website terms',
  description: `Terms for using the ${company.name} website.`,
  eyebrow: 'Terms',
  heading: 'Website terms',
  intro: 'Plain-language terms for using this website.',
  Body: () => (
    <>
      <h2>1. Information only</h2>
      <p>This website gives general information about {company.name} and our services. Details can change, so please confirm anything important with us directly.</p>

      <h2>2. Enquiries are not bookings</h2>
      <p>Using this website or sending an enquiry does not create a contract, quote, booking or order. Any quote or work is agreed directly between you and us. If it is urgent, phone the team.</p>

      <h2>3. Content and trademarks</h2>
      <p>The text, illustrations, animations and photographs on this website belong to {company.name} or are used with permission. Client logos belong to their owners and are their trademarks. Please do not copy content from this website for other uses without permission.</p>

      <h2>4. Links</h2>
      <p>Links to other websites are provided for convenience. We are not responsible for the content of those websites.</p>

      <h2>5. Acceptable use</h2>
      <p>Please do not try to disrupt the website, get around its security, or use it to send unlawful or misleading messages.</p>

      <h2>6. Your consumer rights</h2>
      <p>We provide this website in good faith, but it may contain errors or out-of-date information. Nothing in these terms excludes, restricts or changes any right or remedy you have under the Australian Consumer Law or any other law that cannot lawfully be excluded.</p>

      <h2>7. Contact and changes</h2>
      <p>For questions about these terms or our services, contact us:</p>
      <PolicyContacts />
      <p>We may update these terms if the website changes. The date at the top shows the latest version.</p>

      <h2>Terms for our services</h2>
      <p>Our <Link href="/terms-of-service/">terms of service</Link> are also available.</p>
    </>
  ),
};


export const cookies = {
  title: 'Cookies',
  description: 'How this website uses essential bot protection and cookieless visit statistics.',
  eyebrow: 'Cookies',
  heading: 'Cookies and storage',
  intro: 'We use essential security checks to protect the enquiry form and cookieless statistics to see which pages are useful. We do not use advertising or analytics cookies.',
  Body: () => (
    <>
      <ul>
        <li><strong>Essential security:</strong> Vercel BotID checks browser challenge responses when you submit an enquiry. It uses browser and request information to prevent automated abuse.</li>
        <li><strong>Visit statistics:</strong> If enabled, Vercel Web Analytics counts page views, enquiry steps and phone or email link taps without cookies and without identifying you.</li>
        <li><strong>Analytics and advertising cookies:</strong> none at present. If we add them, they will stay off until you accept them in cookie preferences shown on this website.</li>
        <li><strong>Social media widgets:</strong> none.</li>
        <li><strong>Third-party fonts, maps or videos:</strong> none. Fonts and images are served from this website.</li>
        <li><strong>Browser storage:</strong> the enquiry form does not save your entered details in local or session storage. Security checks may maintain temporary challenge state.</li>
      </ul>
      <p>Bot protection is used only to secure the enquiry service. If we add optional cookies later, you will be able to change or withdraw your choice at any time with <em>Cookie settings</em> at the bottom of each page.</p>
      <p>Links to email, phone or other websites take you to services that may use their own cookies under their own policies. See the <Link href="/privacy/">privacy policy</Link> for how this website handles information.</p>
    </>
  ),
};


export const accessibility = {
  title: 'Accessibility',
  description: `Accessibility features and known limits of the ${company.name} website.`,
  eyebrow: 'Accessibility',
  heading: 'Accessibility',
  intro: 'How this website is built to be usable by as many people as possible, and its known limits.',
  Body: () => (
    <>
      <h2>Features</h2>
      <ul>
        <li>A “Skip to content” link is the first item on every page.</li>
        <li>Navigation, the mobile menu and the enquiry form work with a keyboard, and focus is clearly outlined. The mobile menu closes with Esc and returns focus to its button.</li>
        <li>Layouts adapt to phones, tablets and desktops without sideways scrolling, and text can be zoomed.</li>
        <li>Animation follows your device’s “reduce motion” setting: turn it on and the animations stop, showing their finished state.</li>
        <li>Pages are pre-built HTML, so the content can be read even with JavaScript turned off.</li>
        <li>Photographs and service illustrations have text descriptions. Purely decorative artwork is hidden from screen readers.</li>
        <li>Enquiry form fields have visible labels, and required fields are marked.</li>
        <li>The moving client carousel can be paused by focusing it and pressing Space or Enter. With reduced motion it becomes a still grid.</li>
      </ul>

      <h2>How this was checked</h2>
      <p>Automated browser checks on {POLICY_UPDATED}: every page at desktop width and at phone widths of 390 and 320 pixels, checking for errors, broken images and sideways scrolling, plus reduced-motion behaviour.</p>
      <p>This is <strong>not</strong> a formal audit or certification against WCAG 2.2.</p>

      <h2>Known limits</h2>
      <ul>
        <li>No formal accessibility audit or screen-reader user testing has been done yet.</li>
        <li>Some client logos are images of text.</li>
        <li>There is no on-page switch to stop the animations. They stop when your device’s “reduce motion” setting is on (in Windows, macOS, iOS and Android accessibility settings). The client carousel can also be paused from the keyboard.</li>
      </ul>

      <h2>Need something in another format?</h2>
      <p>If anything on this website is hard to use, or you would like information in another format, contact us and we will help:</p>
      <PolicyContacts />
    </>
  ),
};
