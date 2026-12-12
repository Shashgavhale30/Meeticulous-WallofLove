import Navbar from './components/Navbar/Navbar';
import WallOfLove from './components/WallOfLove/WallOfLove';
import Footer from './components/Footer/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FBF5F3] text-[#2B0A14]">
      <Navbar />
      <main id="content" tabIndex={-1} className="outline-none">
        <WallOfLove />
      </main>
      <Footer />
    </div>
  );
}
