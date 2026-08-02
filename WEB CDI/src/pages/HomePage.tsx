import PageLayout from '../PageLayout'
import { Hero, JoinCTA } from '../SiteSections'

export default function HomePage() {
  return <PageLayout><Hero /><div className="divider-gradient" /><JoinCTA /></PageLayout>
}
