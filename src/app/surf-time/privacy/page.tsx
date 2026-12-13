import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

export const metadata: Metadata = {
  title: 'Surf Time — Privacy Policy',
  description: 'How the Surf Time browser extension handles your data.',
};

const h2 = 'text-2xl font-serif text-primary mt-10 mb-3';
const list = 'list-disc pl-5 text-body space-y-2';

export default function SurfTimePrivacyPage() {
  return (
    <main className="font-sans pt-8 max-w-3xl mx-auto px-4">
      <Navbar showHomeLink={true} />

      <article className="mt-12 mb-16 text-body leading-relaxed">
        <Link href="/surf-time" className="text-sm text-primary hover:underline">
          ← Surf Time
        </Link>
        <h1 className="text-4xl font-serif tracking-tight text-primary mt-4 mb-2">Privacy Policy</h1>
        <p className="text-sm text-body/70">Last updated: December 14, 2026</p>

        <p className="mt-6">
          Surf Time is a Chrome extension that shows you how you spend time in your browser. This
          policy explains what it records, where that data lives, and the one case where any of it
          leaves your device.
        </p>

        <h2 className={h2}>The short version</h2>
        <ul className={list}>
          <li>Your browsing data is stored in your browser, on your device.</li>
          <li>There are no Surf Time servers, accounts, analytics or ads.</li>
          <li>
            The only time data leaves your device is if you turn on AI insights by adding your own
            Gemini API key. Then a summary of your top sites is sent to Google to write your
            insights.
          </li>
          <li>Your data is never sold or shared for any other purpose.</li>
        </ul>

        <h2 className={h2}>What Surf Time records</h2>
        <ul className={list}>
          <li>The address, domain and title of the pages you visit</li>
          <li>How long each tab is open and active, and when you are idle</li>
          <li>Your browser history, read to build your charts and summaries</li>
          <li>Your extension settings, and your Gemini API key if you add one</li>
        </ul>
        <p className="mt-3">
          Surf Time does not read page contents, form inputs, passwords or anything you type. The
          extension watches clicks, scrolls and key presses only to know whether you are active; it
          does not record what was clicked or typed.
        </p>

        <h2 className={h2}>Where it is stored</h2>
        <p>
          Everything is saved in Chrome&apos;s built-in extension storage on your device. It is not
          synced to any Surf Time server, because there isn&apos;t one.
        </p>

        <h2 className={h2}>AI insights (optional)</h2>
        <p>
          AI insights are off until you add your own Google Gemini API key in Settings. When they
          are on, Surf Time sends Google&apos;s Gemini API a summary made of your total browsing
          time, your most-visited domains with the time spent on each, how many different domains
          you visited, and how your browsing is spread across the day and week. It does not send
          full page addresses, page titles or page contents.
        </p>
        <p className="mt-3">
          That request goes from your browser straight to Google under your own API key, and
          Google handles it under its own terms and{' '}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            privacy policy
          </a>
          . Remove your key in Settings and nothing more is sent.
        </p>

        <h2 className={h2}>How your data is used</h2>
        <p>Only to show you your own screen time charts, summaries and insights. Nothing else.</p>

        <h2 className={h2}>Sharing</h2>
        <p>
          Surf Time does not sell, rent or share your data, does not use it for advertising, and
          does not include third-party trackers. Apart from the optional AI request above, no one
          receives it.
        </p>

        <h2 className={h2}>Your control</h2>
        <ul className={list}>
          <li>See all of your data inside the extension.</li>
          <li>Export it as a JSON file from Settings.</li>
          <li>Turn off AI insights by removing your API key.</li>
          <li>Delete everything by uninstalling the extension, which removes its storage.</li>
        </ul>

        <h2 className={h2}>Children</h2>
        <p>Surf Time is not aimed at children under 13 and does not knowingly collect their data.</p>

        <h2 className={h2}>Changes</h2>
        <p>
          If this policy changes, the new version will be posted on this page with a new
          &quot;Last updated&quot; date.
        </p>

        <h2 className={h2}>Contact</h2>
        <p>
          Questions? Email{' '}
          <a href="mailto:hey.prarthan@gmail.com" className="text-primary hover:underline">
            hey.prarthan@gmail.com
          </a>{' '}
          or open an issue on{' '}
          <a
            href="https://github.com/PrarthanAgarwal/surf-time"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            GitHub
          </a>
          .
        </p>
      </article>

      <Footer />
    </main>
  );
}
