import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Landing from "@/pages/Landing"
import Contests from "@/pages/Contests"
import { ScrollToHash } from "@/components/scroll-to-hash"
import { Toaster } from "@/components/ui/sonner"

export default function App() {
  return (
    <Router>
      <ScrollToHash />
      <main className="relative font-sans antialiased">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/concours" element={<Contests />} />
        </Routes>
        <Toaster />
      </main>
    </Router>
  )
}
