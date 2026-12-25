import SiteHeader from '@/components/SiteHeader';

// Shown while a course or lesson is being fetched.
export default function Loading() {
  return (
    <>
      <SiteHeader />
      <main className="wrap" aria-busy="true" aria-label="Loading">
        <div className="skeleton" style={{ height: 44, maxWidth: 420, marginTop: 24 }} />
        <div className="skeleton" style={{ height: 18, maxWidth: 560, marginTop: 16 }} />
        <div className="skeleton" style={{ height: 120, marginTop: 24 }} />
        <div className="skeleton" style={{ height: 120, marginTop: 16 }} />
      </main>
    </>
  );
}
