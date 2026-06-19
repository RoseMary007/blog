import { redirect } from 'next/navigation';

export default function SubscribePage() {
  // Redirect to shared newsletter subscription page
  redirect('/newsletter');
}
