import Header from "../components/Header";
import Hero from "../components/hero/Hero";
import Navbar from "../components/Navbar";
import LoadingPage from "../components/loading/LoadingPage";
import About from "../components/about/About";




export default function Home() {
  return (
    <LoadingPage> 
      <main className="relative w-full overflow-x-clip ">
          <div className="relative w-full h-screen flex flex-col bg-[#fafafa] overflow-hidden">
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
