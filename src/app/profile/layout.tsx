'use client';

import Header from '@/components/common/Header';
import Footer from '@/components/common/Footer';
import PageContainer from '@/components/layout/PageContainer';
import ReactQueryProvider from '@/components/providers/ReactQueryProvider';
import ProfileSidebar from '@/components/profile/ProfileSidebar';
import ProfileInsightsPanel from '@/components/profile/ProfileInsightsPanel';

export default function ProfileAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <div
        className="min-h-screen flex flex-col"
        style={{
          background:
            'linear-gradient(135deg, #e0f2fe 0%, #ecf7fd 12%, #fafbfb 30%, #fdf6f0 55%, #fef5ed 85%, #fef5ed 100%)',
        }}
      >
        <div className="sticky top-0 z-40">
          <Header />
        </div>

        <main className="grow overflow-x-hidden">
          <PageContainer className="py-6 sm:py-8 lg:py-10">
            <div className="grid grid-cols-12 gap-6 lg:gap-8 items-start">
              <aside className="col-span-12 lg:col-span-3">
                <ProfileSidebar />
              </aside>
              <section className="col-span-12 lg:col-span-6 min-w-0">
                {children}
              </section>
              <aside className="col-span-12 lg:col-span-3">
                <ProfileInsightsPanel />
              </aside>
            </div>
          </PageContainer>
        </main>

        <Footer />
      </div>
    </ReactQueryProvider>
  );
}

