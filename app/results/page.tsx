'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuthGuard } from '@/lib/auth';
import { useOnboardingStore } from '@/lib/store';
import { generateCareerRecommendations, generateSkillMatchData } from '@/utils/mockRecommender';
import { Skeleton } from '@/components/ui/skeleton';
import CareerCard from '@/components/career-card';
import { 
  Users, 
  MessageSquare, 
  Download,
  Sparkles,
  TrendingUp,
  BookOpen
} from 'lucide-react';
import Stepper from '@/components/stepper';
import { toast } from 'sonner';

interface CareerRecommendation {
  slug: string;
  title: string;
  summary: string;
  starterSalaryRange: string;
  outlookTag: string;
  difficulty: string;
  keySkills: string[];
  skillMatch: number;
  matchReason: string;
}

export default function ResultsPage() {
  const isAuthenticated = useAuthGuard();
  const router = useRouter();
  const { introData, careerData } = useOnboardingStore();
  const [recommendations, setRecommendations] = useState<CareerRecommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Check if user completed both steps
    if (!introData.name || !careerData.careerGoals) {
      router.push('/intro');
      return;
    }

    // Generate recommendations
    const generateRecommendations = async () => {
      setIsLoading(true);
      
      try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        const results = generateCareerRecommendations({
          interests: introData.interests,
          careerDomains: introData.careerDomains,
          subjectPreferences: careerData.subjectPreferences,
          strengths: careerData.strengths,
          careerGoals: careerData.careerGoals
        });

        setRecommendations(results);
      } catch (error) {
        toast.error('Failed to generate recommendations. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };

    generateRecommendations();
  }, [isAuthenticated, introData, careerData, router]);

  if (!isAuthenticated) {
    return null;
  }

  const steps = [
    { title: 'Personal Info', description: 'Basic details' },
    { title: 'Career Assessment', description: 'Skills & goals' },
    { title: 'Recommendations', description: 'Your results' }
  ];

  const handleViewRoadmap = (slug: string) => {
    router.push(`/roadmap/${slug}`);
  };

  const handleViewDetails = (slug: string) => {
    // For now, redirect to roadmap - could be a separate details page
    router.push(`/roadmap/${slug}`);
  };

  const handleTalkToCounsellor = () => {
    router.push('/counsellors');
  };

  const handleFeedback = () => {
    router.push('/feedback');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Stepper */}
        <Stepper steps={steps} currentStep={3} className="mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Sparkles className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
            </motion.div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4">
              Your Career Recommendations
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based on your interests, skills, and goals, we've identified these career paths 
              that align with your profile. Each recommendation includes a detailed roadmap to help you get started.
            </p>
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="h-[400px]">
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-full mb-4" />
                    <div className="flex space-x-2">
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Skeleton className="h-2 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-6 w-12" />
                      <Skeleton className="h-6 w-16" />
                      <Skeleton className="h-6 w-14" />
                    </div>
                    <div className="space-y-2 pt-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* Results */}
          {!isLoading && recommendations.length > 0 && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {recommendations.map((career, index) => (
                  <motion.div
                    key={career.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <CareerCard
                      title={career.title}
                      summary={career.summary}
                      starterSalaryRange={career.starterSalaryRange}
                      outlookTag={career.outlookTag}
                      difficulty={career.difficulty}
                      skillMatch={career.skillMatch}
                      keySkills={career.keySkills}
                      onViewDetails={() => handleViewDetails(career.slug)}
                      onViewRoadmap={() => handleViewRoadmap(career.slug)}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Action Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader>
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Users className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                      <CardTitle className="text-xl">Talk to a Counsellor</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        Get personalized guidance from our expert career counsellors 
                        to discuss your recommendations and next steps.
                      </p>
                      <Button onClick={handleTalkToCounsellor} className="w-full">
                        Book Session
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader>
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <Download className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                      <CardTitle className="text-xl">Download Report</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        Get a comprehensive PDF report with your recommendations, 
                        roadmaps, and resources to keep handy.
                      </p>
                      <Button variant="outline" className="w-full" onClick={() => toast.info('Download feature coming soon!')}>
                        Download PDF
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardHeader>
                      <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                        <MessageSquare className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                      </div>
                      <CardTitle className="text-xl">Share Feedback</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        Help us improve by sharing your thoughts on these 
                        recommendations and your overall experience.
                      </p>
                      <Button variant="outline" onClick={handleFeedback} className="w-full">
                        Give Feedback
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Summary Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-white dark:bg-gray-800 rounded-lg p-6 border"
              >
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2" />
                  Your Career Match Summary
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {Math.round(recommendations.reduce((acc, rec) => acc + rec.skillMatch, 0) / recommendations.length)}%
                    </div>
                    <div className="text-sm text-muted-foreground">Average Match</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {recommendations.length}
                    </div>
                    <div className="text-sm text-muted-foreground">Recommendations</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary mb-1">
                      {recommendations.filter(r => r.outlookTag === 'Excellent').length}
                    </div>
                    <div className="text-sm text-muted-foreground">Excellent Outlook</div>
                  </div>
                </div>
              </motion.div>
            </>
          )}

          {/* Empty State */}
          {!isLoading && recommendations.length === 0 && (
            <Card className="text-center py-12">
              <CardContent>
                <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No Recommendations Found</h3>
                <p className="text-muted-foreground mb-6">
                  We couldn't generate recommendations based on your current input. 
                  Please try updating your assessment with more detailed information.
                </p>
                <Button onClick={() => router.push('/career-form')}>
                  Retake Assessment
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  );
}