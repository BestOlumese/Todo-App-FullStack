import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Circle, Clock } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

const TodoStats = ({ todos, isLoading }) => {
  if (isLoading) {
    // Show 3 skeleton cards
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardContent className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Skeleton className="h-5 w-5 text-accent" />
              </div>
              <div className="flex-1">
                <Skeleton className="h-4 w-24 mb-2" /> {/* title */}
                <Skeleton className="h-6 w-8" /> {/* number */}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const pending = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <Card>
        <CardContent className="flex items-center gap-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Circle className="h-5 w-5 text-blue-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Total Tasks</p>
            <p className="text-2xl font-semibold">{total}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-3">
          <div className="p-2 bg-green-500/10 rounded-lg">
            <CheckCircle className="h-5 w-5 text-green-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-semibold">{completed}</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="flex items-center gap-3">
          <div className="p-2 bg-orange-500/10 rounded-lg">
            <Clock className="h-5 w-5 text-orange-500" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Pending</p>
            <p className="text-2xl font-semibold">{pending}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TodoStats;
