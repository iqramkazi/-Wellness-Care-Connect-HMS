import { Card } from "@/components/ui/card";
import { UserProfile } from "@clerk/nextjs";

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <Card className="p-6">
        <UserProfile />
      </Card>
    </div>
  );
}
