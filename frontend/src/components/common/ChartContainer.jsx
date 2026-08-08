import { ResponsiveContainer } from "recharts";
import cn from "../../utils/cn";
import Card, { CardHeader } from "../ui/Card";

/**
 * Card wrapper that gives every Recharts chart a consistent responsive frame.
 * Pass a single Recharts chart element as `children`.
 */
export default function ChartContainer({
  title,
  subtitle,
  action,
  height = 280,
  className,
  children,
}) {
  return (
    <Card className={className}>
      {(title || action) && <CardHeader title={title} subtitle={subtitle} action={action} />}
      <div className={cn("mt-5 w-full")} style={{ height }}>
        <ResponsiveContainer width="100%" height="100%">
          {children}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
