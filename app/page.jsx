import Header from "../components/Header";
import Hero from "../components/hero/Hero";
import Navbar from "../components/Navbar";
import LoadingPage from "../components/loading/LoadingPage";
import About from "../components/about/About";
import Heading from "../components/techstack/Heading";
import Techstack from "../components/techstack/Techstack";
import Project from "../components/projects/Project";
import Footer from "../components/footer/Footer";




export default function Home() {
  return (
    <LoadingPage className="bg-[#000000d3]"> 
      <main className="relative w-full overflow-x-clip bg-[#f1f1f1]">
          <div className="relative w-full h-screen flex flex-col  overflow-hidden">
            <div className="shrink-0">
              <Header/>
            </div>
            <Hero/>
          </div>
            <About/>
            <Techstack/>
            <Project/>  
            <Footer/>
      </main>
    </LoadingPage>
  );
}
// page -> header , hero , about
// header -> headerleft , navbar , headerright
// hero -> heroCard , heromodel
// about(relative) -> title , cards with props , scroll (position absolute)
// 
// 
