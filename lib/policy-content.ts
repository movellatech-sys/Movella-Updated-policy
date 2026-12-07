export interface PolicySectionMeta {
  id: string;
  index: string;
  heading: string;
}

export const POLICY_META = {
  brand: 'Movellatech',
  appName: 'Movella Notes',
  companyName: 'Movellatech (Private) Limited',
  title: 'Privacy Policy for Movella Notes',
  lastUpdated: 'Last updated: 5 December 2026',
  intro:
    'Movella Notes is an Android app published by Movellatech (Private) Limited ("Movellatech", "we", "us"), a company registered in Zimbabwe. This policy explains how the app handles your information.',
  contact: {
    company: 'Movellatech (Private) Limited',
    address: '630 Churchill Avenue, Mount Pleasant, Harare, Zimbabwe',
    email: 'movellatech@gmail.com',
    phoneDisplay: '+263 79 076 6896',
    phoneHref: '+263790766896',
  },
} as const;

export const POLICY_SECTIONS: PolicySectionMeta[] = [
  { id: 'short-version', index: '01', heading: 'Short version' },
  { id: 'what-the-app-stores', index: '02', heading: 'What the app stores' },
  { id: 'what-we-do-not-do', index: '03', heading: 'What we do not do' },
  { id: 'backups-by-your-device', index: '04', heading: 'Backups by your device' },
  { id: 'sharing-a-note', index: '05', heading: 'Sharing a note' },
  { id: 'deleting-your-data', index: '06', heading: 'Deleting your data' },
  { id: 'children', index: '07', heading: 'Children' },
  { id: 'changes-to-this-policy', index: '08', heading: 'Changes to this policy' },
  { id: 'contact-us', index: '09', heading: 'Contact us' },
];

export const DO_NOT_DO_ITEMS = [
  'We do not ask you to create an account.',
  'We do not collect your name, email address, location, contacts, photos or device identifiers.',
  'We do not use advertising, analytics or tracking tools.',
  'We do not share any information with third parties.',
  'The app does not request any special permissions on your device.',
] as const;

export const PLAIN_TEXT_POLICY = `Privacy Policy for Movella Notes
Last updated: 5 December 2026

Movella Notes is an Android app published by Movellatech (Private) Limited ("Movellatech", "we", "us"), a company registered in Zimbabwe. This policy explains how the app handles your information.

Short version
We do not collect, store, share or sell your personal information. Your notes stay on your device.

What the app stores
The notes you write, and your app settings (such as dark mode), are saved only in the app's storage on your own phone. They are not sent to us or to any server.

What we do not do
- We do not ask you to create an account.
- We do not collect your name, email address, location, contacts, photos or device identifiers.
- We do not use advertising, analytics or tracking tools.
- We do not share any information with third parties.
- The app does not request any special permissions on your device.

Backups by your device
Android may back up app data to your own Google account if you have device backup turned on. That backup is controlled by your phone's settings and Google's own privacy policy, not by us. You can switch it off in your phone's settings.

Sharing a note
If you choose to share or export a note, the app passes it to the app you select, such as a messaging app. What happens to it after that is governed by that app's policy. We do not see it.

Deleting your data
You can delete any note inside the app. Uninstalling the app removes all its stored notes from your device.

Children
Movella Notes is a general-purpose app and is not directed at children under 13. Because we collect no personal information, we hold no data about any user, including children.

Changes to this policy
If we change how the app handles information, we will update this page and the date at the top.

Contact us
Movellatech (Private) Limited
630 Churchill Avenue, Mount Pleasant, Harare, Zimbabwe
Email: movellatech@gmail.com
Phone: +263 79 076 6896`;
