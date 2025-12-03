import { supabase } from '@/lib/supabaseClient';


export default function Home() {
  console.log('Supabase client:', supabase);

  return (
    <main>
      <h1>CCD Viewer – Home</h1>
      <p>Supabase is configured. Check console for client object.</p>
    </main>
  );
}