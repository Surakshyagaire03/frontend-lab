import { Card } from './ui/Card.jsx';

export default function AboutPanel() {
  return (
    <Card className="space-y-2">
      <h2 className="text-lg font-semibold">About this app</h2>
      <p className="text-muted">
        This panel is a separate chunk. The browser only downloaded it because you clicked the button.
      </p>
    </Card>
  );
}
