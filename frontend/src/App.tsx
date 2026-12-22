import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SquadPage } from './pages/SquadPage';
import { MatchesPage } from './pages/MatchesPage';
import { GalleryPage } from './pages/GalleryPage';
import { InstagramPage } from './pages/InstagramPage';
import { MerchPage } from './pages/MerchPage';
import { SponsorsPage } from './pages/SponsorsPage';
import { MediaKitPage } from './pages/MediaKitPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ScheduleDetailPage } from './pages/ScheduleDetailPage';
import { MatchDetailPage } from './pages/MatchDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/truppen" element={<SquadPage />} />
        <Route path="/matcher" element={<MatchesPage />} />
        <Route path="/matcher/:id" element={<MatchDetailPage />} />
        <Route path="/matcher/resultat/:id" element={<MatchDetailPage />} />
        <Route path="/merch" element={<MerchPage />} />
        <Route path="/sponsorer" element={<SponsorsPage />} />
        <Route path="/mediakit" element={<MediaKitPage />} />
        <Route path="/schema" element={<MatchesPage />} />
        <Route path="/schema/:id" element={<ScheduleDetailPage />} />
        <Route path="/galleri" element={<GalleryPage />} />
        <Route path="/blogg" element={<BlogPage />} />
        <Route path="/blogg/:id" element={<BlogPostPage />} />
        <Route path="/instagram" element={<InstagramPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        {/* Custom 404 page for any unknown routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Analytics />
    </Layout>
  );
};
