import { useState } from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Landing from "@/pages/Landing"
import NotFoundPage from "@/pages/NotFoundPage"
import { RedirectToVoteApp } from "@/components/RedirectToVoteApp"
import { ScrollToHash } from "@/components/scroll-to-hash"
import { Toaster } from "@/components/ui/sonner"
import { I18nProvider } from "@/i18n/context"
import { SplashScreen } from "@/components/SplashScreen"

const splashKey = 'vt-splash-shown'

export default function App() {
  const [splashDone, setSplashDone] = useState(() => sessionStorage.getItem(splashKey) === '1')

  const handleSplashDone = () => {
    sessionStorage.setItem(splashKey, '1')
    setSplashDone(true)
  }

  if (!splashDone) {
    return <SplashScreen onDone={handleSplashDone} />
  }

  return (
    <I18nProvider>
      <Router>
        <ScrollToHash />
        <main className="relative font-sans antialiased">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/concours" element={<RedirectToVoteApp />} />
            <Route path="/concours/:slug" element={<RedirectToVoteApp />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <Toaster />
        </main>
      </Router>
    </I18nProvider>
  )
}
