// Eaters cannot add listings. This file is for route consistency but should not be accessible.
import { redirect } from 'next/navigation';

export default function AddListingPage() {
  redirect('/eater-dashboard');
}
