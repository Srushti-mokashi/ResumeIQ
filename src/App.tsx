import { useState } from 'react'
import { DashboardLayout } from './components/DashboardLayout'
import { ResumeProvider } from './hooks/useResume'
import { Overview } from './pages/Overview'
import { SkillScan } from './pages/SkillScan'
import { ResumeRank } from './pages/ResumeRank'
import { JobMatch } from './pages/JobMatch'
import { History } from './pages/History'
import { JobExplorer } from './pages/JobExplorer'

function App() {
  const [activeSection, setActiveSection] = useState('overview');

  const renderContent = () => {
    switch (activeSection) {
      case 'overview': return <Overview />;
      case 'skill-scan': return <SkillScan />;
      case 'resume-rank': return <ResumeRank />;
      case 'job-match': return <JobMatch />;
      case 'history': return <History />;
      case 'job-explorer': return <JobExplorer />;
      default: return <Overview />;
    }
  };

  return (
    <ResumeProvider>
      <DashboardLayout activeSection={activeSection} onSectionChange={setActiveSection}>
        {renderContent()}
      </DashboardLayout>
    </ResumeProvider>
  )
}

export default App
