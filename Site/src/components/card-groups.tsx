import { Card, Cards } from 'fumadocs-ui/components/card';
import { IconDownload, IconFlag, IconHelp, IconLock, IconShield, IconTrash } from '@/components/icons';

/**
 * Card groups used by overview pages. Defined as components so the search index
 * does not index raw JSX props as page text.
 */
export function WelcomeCards() {
  return (
    <Cards>
      <Card
        icon={<IconFlag className="text-[#4f8eea]" />}
        href="/docs/getting-started"
        title="Getting Started"
        description="New here? Learn what Aimo is, how it works, and how to create an account and sign in."
      />
      <Card
        icon={<IconLock className="text-[#7c5cff]" />}
        href="/docs/privacy-and-permissions"
        title="Privacy & Permissions"
        description="Want to know what we collect? Every data-sharing choice explained in plain language."
      />
      <Card
        icon={<IconShield className="text-[#2f9a49]" />}
        href="/docs/security"
        title="Security & Data Handling"
        description="Want the technical details? Regional storage, AES-256-GCM encryption, and access controls."
      />
      <Card
        icon={<IconHelp className="text-fd-foreground/80" />}
        href="/docs/help/faq"
        title="Help & Support"
        description="Need help? Browse the FAQ, troubleshooting guides, contact details, and changelog."
      />
    </Cards>
  );
}

export function PrivacyControlCards() {
  return (
    <Cards>
      <Card
        icon={<IconDownload className="text-[#4f8eea]" />}
        href="/docs/privacy-and-permissions/export-your-data"
        title="Export your data"
        description="Take a copy of your data at any time from Settings → Privacy."
      />
      <Card
        icon={<IconTrash className="text-[#e5484d]" />}
        href="/docs/privacy-and-permissions/delete-your-account"
        title="Delete your account"
        description="Permanently remove your account and cloud data in the app or on the web."
      />
    </Cards>
  );
}
