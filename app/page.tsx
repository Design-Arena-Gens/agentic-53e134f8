import { Header } from "@/components/Header";
import { AgentSummary } from "@/components/AgentSummary";
import { CampaignPipeline } from "@/components/CampaignPipeline";
import { ContentCalendar } from "@/components/ContentCalendar";
import { TaskBoard } from "@/components/TaskBoard";
import { ChannelIntel } from "@/components/ChannelIntel";
import { StrategyDesigner } from "@/components/StrategyDesigner";
import { AutomationMatrix } from "@/components/AutomationMatrix";
import { InsightsPanel } from "@/components/InsightsPanel";
import { QuickActions } from "@/components/QuickActions";

export default function Page() {
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-10 md:px-8">
      <Header />
      <AgentSummary />
      <QuickActions />
      <CampaignPipeline />
      <ContentCalendar />
      <TaskBoard />
      <ChannelIntel />
      <StrategyDesigner />
      <InsightsPanel />
      <AutomationMatrix />
    </main>
  );
}
