import { Route, Routes } from 'react-router-dom';
import { ProProvider } from '@/src/context/ProContext';
import { DownloadCounterProvider } from '@/src/context/DownloadCounterContext';
import { AudioProvider } from '@/src/context/AudioContext';
import { SavedVoicesProvider } from '@/src/context/SavedVoicesContext';
import { Layout } from '@/src/components/Layout';
import { HomePage } from '@/src/pages/HomePage';
import { FeaturesPage } from '@/src/pages/FeaturesPage';
import { RecitersPage } from '@/src/pages/RecitersPage';
import { ProPage } from '@/src/pages/ProPage';
import { DownloadPage } from '@/src/pages/DownloadPage';

export default function App() {
  return (
    <ProProvider>
      <DownloadCounterProvider>
        <SavedVoicesProvider>
          <AudioProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/reciters" element={<RecitersPage />} />
                <Route path="/pro" element={<ProPage />} />
                <Route path="/download" element={<DownloadPage />} />
                <Route path="*" element={<HomePage />} />
              </Route>
            </Routes>
          </AudioProvider>
        </SavedVoicesProvider>
      </DownloadCounterProvider>
    </ProProvider>
  );
}
