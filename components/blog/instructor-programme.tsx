import { BookOpen, MonitorCheck, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ArticleBlocks } from "./article-blocks";

const icons = [BookOpen, Users, MonitorCheck];

export function InstructorProgramme({ modes }: { modes: { title: string; blocks: string[] }[] }) {
  return (
    <div className="programme-grid">
      {modes.map(({ title, blocks }, index) => {
        const Icon = icons[index];
        return (
          <Card key={title} className="programme-card">
            <CardContent>
              {Icon && <Icon className="programme-icon" size={25} aria-hidden="true" />}
              <h3>{title}</h3>
              <ArticleBlocks blocks={blocks} />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
