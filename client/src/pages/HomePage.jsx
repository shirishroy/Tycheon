import HeroSection from '../components/HeroSection';
import Navbar from '../components/Navbar';
import HorizontalCollection from '../components/HorizontalCollection';
import HomeCards from '../components/HomeCards';
import PeopleFav from '../components/PeopleFav';
// import Footer from '../components/Footer';

export default function HomePage() {
  return (
    <div className="w-full overflow-x-hidden">

      {/* ✅ Navbar - Always on top */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* ✅ HeroSection - Fixed background layer */}
      <div className="fixed top-0 left-0 right-0 z-20">
        <HeroSection />
      </div>

      {/* ✅ Scrollable content - behind Navbar, above Hero */}
      <div className="relative z-30 mt-[90vh] md:mt-[100vh]">
        <HorizontalCollection />
        <HomeCards />
        <PeopleFav />
        {/* <Footer /> */}
      </div>

    </div>
  );
}

