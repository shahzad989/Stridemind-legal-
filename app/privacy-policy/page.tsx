import type { Metadata } from 'next';
import Link from 'next/link';
import LegalLayout, { LegalSection } from '@/components/LegalLayout';

export const metadata: Metadata = {
  title: 'Privacy Policy — Stridemind',
  description: 'Stridemind privacy policy. Learn what data we collect, how we use it, and your rights.',
  alternates: { canonical: 'https://stridemind.app/privacy-policy' },
};

// 2026-11-01 update, made for the Google Play listing: Play reviewers compare
// this page with the Data safety form, so it now names everything the app
// really sends out. PostHog (usage events, keyed by the Supabase user id) and
// Sentry (crashes, a 10% masked session replay, and in-app feedback delivery,
// sendDefaultPii false) had been running in the app without being listed here.
// Google Play joins Apple as a payment processor, and the deletion steps link
// to /delete-account, which Play requires. Mirror any change here into the
// legacy privacy-policy.html at the repo root: GitHub Pages still serves it.
// 2026-12-04: spoken answers shipped in the story chapters, so the microphone,
// the phone's own speech service, the ElevenLabs backup and the saved words of
// unmatched answers are described here. Checked against the app's code
// (lib/storyPlayer.ts, app/chapter.tsx, the audio engine, migrations 063/064).
// WHY it says the microphone stays on for the whole chapter: it does, with
// only the moments around each question turned into words. WHY it does not say
// recognition is always on the phone: some phones use their maker's servers.
// 2026-12-11: the app adds PostHog screen recordings (owner wants to watch how
// the first Apple Ads users move through the app). App setting: typed fields
// masked, images shown, no console logs or network calls (app repo
// lib/posthog.ts). WHY it promises only that typed text is hidden: PostHog may
// show other on-screen text, such as the name in Home's greeting, so the page
// must not claim all text is hidden. Apple guideline 2.5.14 wants recording
// disclosed; this paragraph is that disclosure.
// 2026-12-24: sharing with people you know (app repo docs/together/README.md,
// migrations 086 to 089), and four lines the app had outgrown: spoken answers
// are used in Striddle and the games too; the "name as many" question always
// sends its recording to ElevenLabs and its words are kept WITH the account
// (completions.score.bonus.heard), not without it; steps and distance are saved
// with every walk, not only check-ins; "how did you hear about us" is gone and
// creator codes came instead.
// 2026-12-25: notifications about people you share with (app repo migration 091)
// go through Expo and Apple or Google. Reminders are still made on the phone.
// 2026-12-28: the day's mystery can be played at /today, so what a browser sends
// is described too (app repo supabase/functions/web-mystery).
// 2026-12-28: games send words they did not recognise to Anthropic for a second
// look (app repo lib/secondLook.ts, supabase/functions/walt), and Anthropic joins
// the list of services.
// 2026-12-29: the walking exercises page plays a video from YouTube (Cookies section).
export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Privacy Policy" lastUpdated="December 29, 2026">
      <p className="text-lg text-gray-700 leading-relaxed mb-10">
        Stridemind (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the app&rdquo;) is a cognitive training app built
        for active adults. This policy explains what data we collect, how we use it, and your
        rights around it.
      </p>

      <LegalSection title="Who We Are">
        <p>
          Stridemind is an independently developed app. If you have questions about this policy,
          contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">
            appstridemind@gmail.com
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="What We Collect">
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Account information:</strong> your name and email address when you create an
            account. If you sign in with Apple or Google, we receive your name and email address
            from them instead of a password.
          </li>
          <li>
            <strong>Usage data:</strong> the training sessions you complete, their duration, your
            activity history within the app, your game scores and which questions you got right,
            and the weekly goal you set.
          </li>
          <li>
            <strong>Check-in results:</strong> if you take the optional cognitive check-ins, we store
            your results, such as scores and reaction times, so the app can show you how they change
            over time. These results are not a medical assessment and we do not treat them as one.
          </li>
          <li>
            <strong>Motion data during sessions:</strong>{' '}with your permission, the app reads step
            counts from your phone&apos;s built-in motion sensors while a session or check-in is
            running, to confirm you were walking and to measure your walking pace. A summary, such
            as your steps, distance and steps per minute, is stored with your walks and check-in
            results. The app does not read
            motion data outside of an active session or check-in.
          </li>
          <li>
            <strong>Answers to the setup questions:</strong> when you first open the app, you can
            answer a few optional questions, such as what you would like to work on and when you
            would like a reminder. Your answers are recorded with your app usage data.
          </li>
          <li>
            <strong>Creator codes:</strong>{' '}if you type in a code from someone who recommended
            Stridemind, we save it with your account, so we know who sent you.
          </li>
          <li>
            <strong>Spoken answers (optional):</strong>{' '}in Striddle, the other games and the story chapters, you can choose to answer questions out loud. Stridemind uses your phone&apos;s microphone for this only if you turn it on and give your permission. The microphone stays on while the game or chapter plays, and the app listens for your answer in the few seconds around each question.
            <p className="mt-2">
              Your phone&apos;s speech recognition turns your answer into words. This often happens on the phone itself, but on some phones the speech service run by Apple, Google or your phone&apos;s maker may process the audio on its own servers.
            </p>
            <p className="mt-2">
              When your phone cannot make out an answer, the app sends that one short recording over an encrypted connection, through our server, to a company called ElevenLabs, which turns it into text. This can happen with any question. When a question asks you to name as many things as you can, the recording of your answer, about twenty seconds long, is always sent this way so that none of them are missed. The words the question expects may be sent along with it. We do not send ElevenLabs your name, email address or account details. A recording can also pick up other sounds or voices near you.
            </p>
            <p className="mt-2">
              In Striddle you can also choose to talk with Walt, and his replies are made by AI. When you do, the words you said are sent through our server to Anthropic, whose AI, Claude, writes his reply. ElevenLabs turns that reply into his voice. Your name, your email address and your account are not sent to either company. Our server keeps Walt&apos;s reply, and what you guessed or asked about, so that the same reply can be used again. Nothing kept with it says who you are. To stop one person using up the day&apos;s replies, it also counts turns under a scrambled code that changes every day. What you and Walt said stays on your phone, so you can read it afterwards. If you report something Walt said, that part of the conversation is sent to us with your report. You can turn Walt&apos;s live replies off at any time in Settings.
            </p>
            <p className="mt-2">
              In the games, practice and the story chapters, the app sometimes hears your words but does not recognise them as the answer. If you have agreed to this in the app, it then sends the words, the question and its right answers through our server to Anthropic, where Claude checks whether you had it right. The recording is never sent to Anthropic, and neither are your name, your email address or your account. Our server does not keep the words it passes on for this check. To stop one person using up the day&apos;s checks, it counts them under a scrambled code that changes every day. Turning off Walt&apos;s live replies or spoken answers in Settings turns this off too.
            </p>
            <p className="mt-2">
              On The Survey Board, when you give an answer the app does not know, the words you said are sent through our server to Anthropic, whose AI writes Walt&apos;s reply, and ElevenLabs turns it into his voice. Our server keeps the reply with the thing you named, and nothing kept with it says who you are.
            </p>
            <p className="mt-2">
              Neither the app nor our server keeps recordings of your voice. A recording is held briefly in temporary storage on your phone and is then deleted. If the app closes unexpectedly, anything left over is deleted the next time a game or chapter starts.
            </p>
            <p className="mt-2">
              When a question has expected answers and the app cannot match what it heard to one of them, we save the words it heard, along with the game or chapter, the question, the type of phone and the app version, so we can get better at understanding answers. These words are saved without your name or account. We do not save what you say to open questions about yourself.
            </p>
            <p className="mt-2">
              The &ldquo;name as many&rdquo; question is different. The words we heard are saved with your score, in your account, and they are deleted when you delete your account.
            </p>
            <p className="mt-2">
              We also save whether each game question was answered correctly and how quickly, without your name or account, so we can tell which questions are too easy or too hard.
            </p>
            <p className="mt-2">
              You can turn spoken answers off at any time in the app&apos;s Settings, or by turning off microphone access for Stridemind in your phone&apos;s settings.
            </p>
          </li>
          <li>
            <strong>Playing in a web browser:</strong>{' '}you can play the day&apos;s mystery at stridemind.app/today without the app or an account. What you type or say to Walt goes through our server to Anthropic as words, and Claude writes his reply. Our server keeps the reply and those words so they can be used again, with nothing that says who you are, so please do not type anything private. If you talk to Walt, your browser turns your voice into words, and some browsers send the sound to a company such as Google or Apple to do that. We never receive the sound. Your browser remembers the day&apos;s game and a made-up code. To stop one person using up the day&apos;s replies, our server counts turns under a scrambled version of that code and of your internet address. It changes every day.
          </li>
          <li>
            <strong>Making a mystery for somebody:</strong>{' '}at stridemind.app/make-a-mystery you can write who a mystery is for, who it is from, who or what it is about, and three true things. Our server sends those words to Anthropic, where Claude writes the clues, and sends the clues and the two names to ElevenLabs, which gives Walt his voice. We keep the names, the clues, the recordings and a scrambled code for the browser that made it. Anyone who has the link can open the mystery. Everything is deleted after sixty days, and a draft you never had recorded is deleted after about a day. What somebody types or says while playing it is not kept. If a mystery is about you and you want it gone sooner, press &quot;Something is wrong with this mystery&quot; on its page, or write to us.
          </li>
          <li>
            <strong>Story chapters and replies:</strong>{' '}we save the chapters you finish to your account, along with which chapters you answered out loud and the replies you tap to Walt and June&apos;s questions after a walk. Your replies and your chapter scores are also recorded with your app usage data.
          </li>
          <li>
            <strong>Sharing with people you know (optional):</strong>{' '}you can connect with
            another person, or start or join a group. We save who you are connected with, the name
            of a group, the name you choose for yourself in it, and the short ready-made messages
            you send, such as &ldquo;Nice walk.&rdquo; We never read the contacts on your phone. The
            next section explains who can see what.
          </li>
          <li>
            <strong>Subscription status:</strong> whether you have an active premium subscription,
            managed through RevenueCat.
          </li>
          <li>
            <strong>Our App Store ads (iPhone only):</strong>{' '}if you found Stridemind through one of our ads in the App Store, Apple tells our subscription service, RevenueCat, which of our ads it was. This lets us see which ads lead to trials and subscriptions.
          </li>
          <li>
            <strong>Feedback you send:</strong>{' '}if you use Share Feedback in the app, we store your
            message, the topic you chose, your app version, and your phone&apos;s system version, so
            we can read it and fix what you describe.
          </li>
          <li>
            <strong>App usage and crash data:</strong> we record which screens you open and which
            buttons you tap, which walks you start and finish, and the details of any crash or
            error, including your phone model and system version. For a small share of app
            sessions, the crash service also keeps a short screen recording with all text and
            images hidden, so we can see where something went wrong. We also keep screen
            recordings of app sessions so we can see how people find their way around Stridemind.
            Anything you type, such as your email address and password, is hidden in them. The
            recordings show what is on the screen and where you tap, never your camera or
            microphone. This data is linked to a random account number, not to your name or email
            address.
          </li>
          <li>
            <strong>Website analytics:</strong> if you visit stridemind.app in a web browser, we use
            Google Analytics to see general information about that visit, such as which pages were
            viewed, how you arrived at the site, and your approximate location, device, and browser.
            This applies only to browsing our website, not to your account or your use of the app.
          </li>
        </ul>
        <p>We do not collect precise location data. We do not sell your data, and we do not use it to show you ads.</p>
      </LegalSection>

      <LegalSection title="Sharing With People You Know">
        <p>
          Nothing is shared with anyone else in the app until you agree to connect with them. Once
          you are connected, these people can see:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Your first name, or the name you choose for yourself in a group.</li>
          <li>The days you played Striddle. Once they have played that day too, they can also see your result, such as how many clues you needed. In a group of seven or more people, they see only how many people got it on each clue. They never see what you said to Walt.</li>
          <li>The day and length of your walks and sessions at home. A group also shows who has walked the most this week.</li>
          <li>The jigsaw pieces you add to your shared picture, and who started or leads a group.</li>
          <li>The messages you send them.</li>
        </ul>
        <p>
          They cannot see where you walked, what you said out loud, your check-in results, your
          email address, or anything you did before the day you connected.
        </p>
        <p>
          An invitation link shows your first name, and the name of the group if there is one, to
          anyone who opens it while it still works. Please send it only to people you know.
        </p>
        <p>
          You can stop sharing or leave a group at any time. The others can then no longer see your
          activity, and nobody gets a message about it. Jigsaw pieces you added to a group&apos;s
          picture stay there without your name. If someone removes you from a group, the people who
          lead it can still see your first name in a list, so they can let you back in.
        </p>
        <p>
          If you allow notifications, we use Expo, together with Apple or Google, to deliver them to
          your phone. A notification about someone you share with can include their first name and
          what they did, such as playing today&apos;s Striddle or sending you a message.
        </p>
      </LegalSection>

      <LegalSection title="How We Use Your Data">
        <ul className="list-disc pl-6 space-y-2">
          <li>To display your training history and progress inside the app.</li>
          <li>To calculate your weekly training progress toward your goal.</li>
          <li>To show how your check-in results change over time on your Progress screen.</li>
          <li>To tell whether Stridemind heard your spoken answer correctly, and to carry the story on from what you said.</li>
          <li>To improve how Stridemind understands spoken answers.</li>
          <li>To show your activity to the people you choose to connect with, and theirs to you.</li>
          <li>To manage your account and subscription status.</li>
          <li>To find and fix problems, and to learn which parts of the app people use.</li>
          <li>
            To send optional reminders through local notifications on your device (only if you
            enable them). These notifications are generated locally and do not transmit any data
            to our servers.
          </li>
        </ul>
        <p>We do not sell your data. We do not use your data to show you ads.</p>
      </LegalSection>

      <LegalSection title="Data Security">
        <p>
          All data transmitted between the app and our servers is encrypted in transit using
          HTTPS/TLS. Your account data is stored securely through Supabase, which maintains its
          own security certifications and practices.
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Services">
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong>Supabase</strong>: database and authentication. Your account data and session
            history are stored here.{' '}
            <a href="https://supabase.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Supabase Privacy Policy
            </a>
          </li>
          <li>
            <strong>RevenueCat</strong>: subscription management. Purchase and entitlement data is
            processed here.{' '}
            <a href="https://www.revenuecat.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              RevenueCat Privacy Policy
            </a>
          </li>
          <li>
            <strong>Expo</strong>: app development platform used to build and deliver the app.{' '}
            <a href="https://expo.dev/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Expo Privacy Policy
            </a>
          </li>
          <li>
            <strong>PostHog</strong>: app usage analytics. Records which screens and features are
            used, and screen recordings of app sessions with anything you type hidden, linked to a
            random account number.{' '}
            <a href="https://posthog.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              PostHog Privacy Policy
            </a>
          </li>
          <li>
            <strong>Sentry</strong>: crash and error reporting, and delivery of the feedback you send
            from the app. It is not sent your name or email address.{' '}
            <a href="https://sentry.io/privacy/" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Sentry Privacy Policy
            </a>
          </li>
          <li>
            <strong>Apple and Google</strong>: payment processing for in-app subscriptions is handled
            entirely by the store you bought from, the Apple App Store or Google Play. We never see
            your payment details.{' '}
            <a href="https://policies.google.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
            </a>
          </li>
          <li>
            <strong>Speech recognition on your phone</strong>: spoken answers are first turned into words by the speech service that comes with your phone, from Apple, Google or your phone&apos;s maker, under that company&apos;s privacy policy.{' '}
            <a href="https://www.apple.com/legal/privacy/" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Apple Privacy Policy
            </a>{' '}
            <a href="https://policies.google.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
            </a>
          </li>
          <li>
            <strong>ElevenLabs</strong>: turns speech into text. It is used only if you have turned on spoken answers, for answers your phone could not make out and for questions that ask you to name as many things as you can.{' '}
            <a href="https://elevenlabs.io/privacy-policy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              ElevenLabs Privacy Policy
            </a>
          </li>
          <li>
            <strong>Anthropic</strong>: its AI, Claude, writes Walt&apos;s live replies and checks spoken answers the app did not recognise. It receives words, never recordings.{' '}
            <a href="https://www.anthropic.com/legal/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Anthropic Privacy Policy
            </a>
          </li>
          <li>
            <strong>Sign in with Apple and Google Sign-In</strong>: optional ways to create an
            account. If you use one, Apple or Google tells us your name and email address and
            confirms it is you.
          </li>
          <li>
            <strong>Google Analytics</strong>: website analytics for stridemind.app. Helps us
            understand how visitors use our website. This service is not used inside the app itself.{' '}
            <a href="https://policies.google.com/privacy" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
              Google Privacy Policy
            </a>
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Our website (stridemind.app) uses cookies through Google Analytics to distinguish visitors
          and measure how the site is used. These cookies do not identify you by name and are not
          used for advertising. You can block or delete cookies through your browser settings, or opt
          out of Google Analytics specifically using the{' '}
          <a href="https://tools.google.com/dlpage/gaoptout" className="text-brand-dark hover:text-brand underline" target="_blank" rel="noopener noreferrer">
            Google Analytics Opt-out Browser Add-on
          </a>
          . The mobile app does not use cookies; it stores data locally on your device and through the
          services listed above.
        </p>
        <p>
          Our page of brain exercises to do while walking shows a video in YouTube&rsquo;s
          privacy-enhanced player. When you reach the video, your browser connects to YouTube, which
          is part of Google and handles that connection under its own privacy policy.
        </p>
      </LegalSection>

      <LegalSection title="International Data Transfers">
        <p>
          Stridemind uses Supabase, which stores data on infrastructure hosted in the United States
          (Amazon Web Services). If you are located outside the United States, your data may be
          transferred to and processed in the US.
        </p>
        <p>
          Where required by applicable law, we rely on standard contractual clauses or equivalent
          safeguards to legitimize such transfers. By using the app, you acknowledge that your data
          may be processed in the United States.
        </p>
      </LegalSection>

      <LegalSection title="Data Retention">
        <p>
          Your data is retained for as long as your account is active. If you delete your account,
          your personal data is deleted within 30 days. The saved words from answers the app could not match are not linked to your account, so deleting your account does not remove them.
        </p>
        <p>
          You can delete your account yourself in the app under Settings, then Account, then
          Delete Account, or ask us by email. Our{' '}
          <Link href="/delete-account" className="text-brand-dark hover:text-brand underline">
            account deletion page
          </Link>{' '}
          gives the steps and explains what is removed and what is kept.
        </p>
      </LegalSection>

      <LegalSection title="Your Rights (All Users)">
        <p>
          Regardless of where you are located, you can request access to, correction of, or
          deletion of your personal data at any time by contacting us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">
            appstridemind@gmail.com
          </a>
          . We will respond within 30 days.
        </p>
      </LegalSection>

      <LegalSection title="California Residents (CCPA)">
        <p>If you are a California resident, you have the following rights under the California Consumer Privacy Act:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Right to know</strong> — you can request information about the personal data we collect and how we use it.</li>
          <li><strong>Right to delete</strong> — you can request that we delete your personal data.</li>
          <li><strong>Right to opt out of sale</strong> — we do not sell your personal data to third parties.</li>
          <li><strong>Right to non-discrimination</strong> — we will not treat you differently for exercising any of these rights.</li>
        </ul>
        <p>
          To exercise any of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="EEA and UK Residents (GDPR / UK GDPR)">
        <p>
          If you are located in the European Economic Area or the United Kingdom, you have the following rights under the General Data Protection Regulation (GDPR) or equivalent UK law:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Right of access</strong> — you can request a copy of the personal data we hold about you.</li>
          <li><strong>Right to rectification</strong> — you can ask us to correct inaccurate or incomplete data.</li>
          <li><strong>Right to erasure</strong> — you can request that we delete your personal data.</li>
          <li><strong>Right to restriction</strong> — you can ask us to limit how we use your data in certain circumstances.</li>
          <li><strong>Right to data portability</strong> — you can request your data in a structured, machine-readable format.</li>
          <li><strong>Right to object</strong> — you can object to our processing of your data where we rely on legitimate interests as a legal basis.</li>
        </ul>
        <p>
          Our legal basis for processing your data is the performance of our contract with you
          (providing the app and its features). Spoken answers and sharing with other people happen
          only with your consent, which you can withdraw at any time in the app. To exercise any of these rights or to lodge a
          complaint, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
          You also have the right to lodge a complaint with your local data protection authority.
        </p>
      </LegalSection>

      <LegalSection title="Canadian Residents (PIPEDA / Quebec Law 25)">
        <p>
          If you are a Canadian resident, you have rights under the Personal Information Protection
          and Electronic Documents Act (PIPEDA) and, if you are a Quebec resident, under Quebec
          Law 25. These include the right to access your personal information, to request
          corrections, and to withdraw consent to our use of your data (subject to legal and
          contractual restrictions). To exercise any of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Australian Residents (Privacy Act 1988)">
        <p>
          If you are located in Australia, we handle your personal information in accordance with
          the Australian Privacy Act 1988 and the Australian Privacy Principles (APPs). You have
          the right to access your personal information and to request corrections. To make a
          request or raise a privacy concern, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
          If we do not resolve your complaint to your satisfaction, you may escalate it to the
          Office of the Australian Information Commissioner (OAIC).
        </p>
      </LegalSection>

      <LegalSection title="Brazilian Residents (LGPD)">
        <p>
          If you are located in Brazil, your personal data is processed in accordance with the Lei
          Geral de Proteção de Dados (LGPD — Federal Law No. 13,709/2018). You have the right to
          confirm the existence of processing, access your data, correct incomplete or inaccurate
          data, request anonymization or deletion, request data portability, and revoke consent.
          To exercise any of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Japanese Residents (APPI)">
        <p>
          If you are located in Japan, your personal information is handled in accordance with the
          Act on the Protection of Personal Information (APPI). You have the right to request
          disclosure, correction, addition, deletion, or cessation of use of your personal
          information. To make a request, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="South Korean Residents (PIPA)">
        <p>
          If you are located in South Korea, your personal information is processed in accordance
          with the Personal Information Protection Act (PIPA). You have the right to access,
          correct, delete, and suspend processing of your personal information. To exercise any
          of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Indian Residents (DPDP Act)">
        <p>
          If you are located in India, your personal data is processed in accordance with the
          Digital Personal Data Protection Act, 2023 (DPDP Act). You have the right to access
          information about your data, to correct inaccurate data, and to request erasure. To
          exercise any of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Swiss Residents (nFADP)">
        <p>
          If you are located in Switzerland, your personal data is processed in accordance with the
          revised Federal Act on Data Protection (nFADP), in force since September 1, 2023. You
          have the right to information about your data, to correction, and to deletion. To exercise
          any of these rights, contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>.
        </p>
      </LegalSection>

      <LegalSection title="Other Jurisdictions">
        <p>
          If you are located in a jurisdiction not listed above that grants you privacy rights under
          applicable law, you may contact us at{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">appstridemind@gmail.com</a>{' '}
          to exercise those rights. We will respond within 30 days and will make reasonable efforts
          to comply with applicable local requirements.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          Stridemind is designed for adults. We do not knowingly collect data from
          anyone under the age of 13 (or a higher age if required by your local law).
        </p>
      </LegalSection>

      <LegalSection title="Changes to This Policy">
        <p>
          If we make material changes to this policy, we will update the date at the top and notify
          users through the app where appropriate.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions or requests:{' '}
          <a href="mailto:appstridemind@gmail.com" className="text-brand-dark hover:text-brand underline">
            appstridemind@gmail.com
          </a>
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
