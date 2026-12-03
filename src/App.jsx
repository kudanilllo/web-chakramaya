import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MaterialsSection from './components/MaterialsSection';
import ScheduleSection from './components/ScheduleSection';
import MembersSection from './components/MembersSection';
import GallerySection from './components/GallerySection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-chakramaya-ink">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <MaterialsSection />
        <ScheduleSection />
        <MembersSection />
        <GallerySection />
      </main>
      <Footer />
    </div>
  );
}
