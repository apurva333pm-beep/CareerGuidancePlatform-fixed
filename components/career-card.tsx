import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, DollarSign, BarChart3 } from 'lucide-react';

interface CareerCardProps {
  title: string;
  summary: string;
  starterSalaryRange: string;
  outlookTag: string;
  difficulty: string;
  skillMatch: number;
  keySkills: string[];
  onViewDetails: () => void;
  onViewRoadmap: () => void;
}

export default function CareerCard({
  title,
  summary,
  starterSalaryRange,
  outlookTag,
  difficulty,
  skillMatch,
  keySkills,
  onViewDetails,
  onViewRoadmap,
}: CareerCardProps) {
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'hard':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getOutlookColor = (outlook: string) => {
    switch (outlook.toLowerCase()) {
      case 'excellent':
        return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900 dark:text-emerald-200';
      case 'very good':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'good':
        return 'bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  return (
    <Card className="h-full hover:shadow-lg transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl mb-2">{title}</CardTitle>
            <p className="text-muted-foreground text-sm">{summary}</p>
          </div>
          <div className="flex flex-col items-end space-y-2">
            <Badge className={getOutlookColor(outlookTag)}>
              <TrendingUp className="h-3 w-3 mr-1" />
              {outlookTag}
            </Badge>
            <Badge className={getDifficultyColor(difficulty)}>
              {difficulty}
            </Badge>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Skill Match */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Skill Match</span>
            <span className="text-sm text-muted-foreground">{skillMatch}%</span>
          </div>
          <Progress value={skillMatch} className="h-2" />
        </div>

        {/* Salary Range */}
        <div className="flex items-center space-x-2 text-sm">
          <DollarSign className="h-4 w-4 text-green-600" />
          <span className="font-medium">Starting Salary:</span>
          <span className="text-muted-foreground">{starterSalaryRange}</span>
        </div>

        {/* Key Skills */}
        <div>
          <div className="flex items-center space-x-2 mb-3">
            <BarChart3 className="h-4 w-4" />
            <span className="text-sm font-medium">Key Skills</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {keySkills.slice(0, 4).map((skill, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {keySkills.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{keySkills.length - 4} more
              </Badge>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col space-y-2 pt-4 border-t">
          <Button onClick={onViewRoadmap} className="w-full">
            View Career Path
          </Button>
          <Button onClick={onViewDetails} variant="outline" className="w-full">
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}