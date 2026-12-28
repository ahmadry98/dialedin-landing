export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-sm font-semibold text-gray-500">DialedIn</p>
        <h1 className="mt-4 text-4xl font-bold">Privacy Policy</h1>
        <p className="mt-3 text-sm text-gray-500">Effective September 3, 2026 · Updated December 28, 2026</p>

        <div className="mt-10 space-y-8 leading-7 text-gray-700">
          <section id="delete-account" className="rounded-xl border border-gray-200 p-5">
            <h2 className="text-xl font-semibold text-gray-900">Delete your DialedIn account and data</h2>
            <p className="mt-2">
              To request deletion without the app, email{" "}
              <a className="font-medium underline" href="mailto:support@dialedin.me?subject=Delete%20my%20DialedIn%20account">
                support@dialedin.me
              </a>{" "}
              from the email address you use for DialedIn. Put “Delete my DialedIn account” in the subject
              and ask us to delete your account and associated data. You can do this after uninstalling the app.
              We may ask you to verify ownership. Never send your password or a verification code.
            </p>
            <p className="mt-2">
              In the app, open <strong>Account → Delete account</strong> and confirm. Deleting your
              account does not cancel a subscription. Cancel any active subscription through the App Store
              or Google Play to prevent future charges.
            </p>
            <p className="mt-2">
              Account deletion removes your DialedIn sign-in, shot history, usage records and private uploads.
              Equipment names in the shared catalog can remain without your account ID or shot details.
              Apple, Google and RevenueCat may retain purchase records under their own policies.
              We may retain records needed for security or legal obligations for as long as necessary for
              those purposes. The normal retention period for subscription event IDs used to prevent duplicate
              processing is 90 days. Account deletion also requests removal of those records.
            </p>
          </section>
          <section><h2 className="text-xl font-semibold text-gray-900">Information We Handle</h2><p className="mt-2">We handle account information, selected espresso equipment, grind settings, dose, roast, taste notes, shot history, and photos, audio, or video that you choose to submit for analysis. We also receive subscription status and transaction identifiers from RevenueCat and the applicable app store. DialedIn does not receive complete payment-card details.</p></section>
          <section><h2 className="text-xl font-semibold text-gray-900">How We Use Information</h2><p className="mt-2">We use this information to authenticate accounts, provide espresso analysis and recommendations, maintain history, enforce usage allowances, restore subscriptions, prevent abuse, operate the service, and troubleshoot failures. We use equipment names to improve our catalog and subscription data to understand purchases and usage. RevenueCat may determine your country from your IP address for subscription reporting.</p></section>
          <section><h2 className="text-xl font-semibold text-gray-900">Service Providers</h2><p className="mt-2">DialedIn uses Amazon Web Services, including Cognito, S3, DynamoDB, Bedrock, CloudFront, and CloudWatch. RevenueCat processes subscription status, while Apple or Google processes native payments.</p></section>
          <section><h2 className="text-xl font-semibold text-gray-900">Storage and Security</h2><p className="mt-2">User media is stored privately and accessed to provide requested features. DialedIn uses encrypted HTTPS connections, server-side token verification, and restricted cloud permissions. No internet service can guarantee absolute security.</p></section>
          <section><h2 className="text-xl font-semibold text-gray-900">Retention and Deletion</h2><p className="mt-2">Account data and shot history are retained while your account exists. See <a className="underline" href="#delete-account">how to delete your DialedIn account and data</a> above. Chat sessions may also be stored on your device. Clear the chat or remove the app’s local data to remove those copies.</p></section>
          <section><h2 className="text-xl font-semibold text-gray-900">Contact</h2><p className="mt-2">For privacy or deletion questions, contact <a className="underline" href="mailto:support@dialedin.me">support@dialedin.me</a>.</p></section>
        </div>
      </article>
    </main>
  );
}
