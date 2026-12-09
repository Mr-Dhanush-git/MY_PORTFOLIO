import Header from "../components/Header";
import Hero from "../components/hero/Hero";
import Navbar from "../components/Navbar";
import LoadingPage from "../components/loading/LoadingPage";
import About from "../components/about/About";




export default function Home() {
  return (
    <LoadingPage className="bg-[#f3f3f3d3]"> 
      <main className="relative w-full overflow-x-clip bg-[#f3f3f3d3]">
          <div className="relative w-full h-screen flex flex-col  overflow-hidden">
            <div className="shrink-0">
              <Header/>
            </div>
            <Hero/>
          </div>
            <About/>  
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
