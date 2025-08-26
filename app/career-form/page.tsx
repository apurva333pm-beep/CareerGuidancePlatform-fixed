'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useAuthGuard } from '@/lib/auth';
import { useOnboardingStore } from '@/lib/store';
import { ArrowLeft, ArrowRight, X, Loader2 } from 'lucide-react';
import Stepper from '@/components/stepper';
import { toast } from 'sonner';

const careerSchema = z.object({
  subjectPreferences: z.array(z.string()).min(1, 'Select at least one subject preference'),
  strengths: z.string().min(10, 'Please describe your strengths in at least 10 characters'),
  weaknesses: z.string().min(10, 'Please describe areas for improvement in at least 10 characters'),
  careerGoals: z.string().min(20, 'Please describe your career goals in at least 20 characters')
});

type CareerFormData = z.infer<typeof careerSchema>;

const subjectOptions = [
  'Mathematics', 'Computer Science', 'Physics', 'Chemistry', 'Biology',
  'English Literature', 'History', 'Psychology', 'Economics', 'Art & Design',
  'Music', 'Drama', 'Physical Education', 'Geography', 'Philosophy',
  'Business Studies', 'Sociology', 'Politics', 'Foreign Languages', 'Engineering'
];

export default function CareerFormPage() {
  const isAuthenticated = useAuthGuard();
  const router = useRouter();
  const { careerData, setCareerData, introData } = useOnboardingStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    careerData.subjectPreferences || []
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<CareerFormData>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      subjectPreferences: selectedSubjects,
      strengths: careerData.strengths || '',
      weaknesses: careerData.weaknesses || '',
      careerGoals: careerData.careerGoals || ''
    }
  });

  if (!isAuthenticated) {
    return null;
  }

  // Check if user completed intro step
  if (!introData.name) {
    router.push('/intro');
    return null;
  }

  const addSubject = (subject: string) => {
    if (!selectedSubjects.includes(subject)) {
      const newSubjects = [...selectedSubjects, subject];
      setSelectedSubjects(newSubjects);
      setValue('subjectPreferences', newSubjects);
    }
  };

  const removeSubject = (subject: string) => {
    const newSubjects = selectedSubjects.filter(s => s !== subject);
    setSelectedSubjects(newSubjects);
    setValue('subjectPreferences', newSubjects);
  };

  const onSubmit = async (data: CareerFormData) => {
    setIsSubmitting(true);
    
    try {
      // Save form data
      setCareerData(data);
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast.success('Assessment completed! Generating your recommendations...');
      router.push('/results');
    } catch (error) {
      toast.error('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const steps = [
    { title: 'Personal Info', description: 'Basic details' },
    { title: 'Career Assessment', description: 'Skills & goals' },
    { title: 'Recommendations', description: 'Your results' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Stepper */}
        <Stepper steps={steps} currentStep={2} className="mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Career Assessment</CardTitle>
              <p className="text-muted-foreground">
                Help us understand your preferences and aspirations to provide the best career recommendations.
              </p>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Subject Preferences */}
                <div className="space-y-4">
                  <div>
                    <Label>Subject Preferences</Label>
                    <p className="text-sm text-muted-foreground">
                      Which subjects do you enjoy most or perform well in?
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {subjectOptions.map((subject) => (
                      <Badge
                        key={subject}
                        variant={selectedSubjects.includes(subject) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/80 transition-colors"
                        onClick={() => 
                          selectedSubjects.includes(subject) 
                            ? removeSubject(subject)
                            : addSubject(subject)
                        }
                      >
                        {subject}
                        {selectedSubjects.includes(subject) && (
                          <X className="h-3 w-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>

                  {selectedSubjects.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Selected Subjects:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedSubjects.map((subject) => (
                          <Badge key={subject} variant="secondary">
                            {subject}
                            <button
                              type="button"
                              onClick={() => removeSubject(subject)}
                              className="ml-2 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {errors.subjectPreferences && (
                    <p className="text-sm text-destructive">{errors.subjectPreferences.message}</p>
                  )}
                </div>

                {/* Strengths */}
                <div className="space-y-2">
                  <Label htmlFor="strengths">Your Strengths</Label>
                  <p className="text-sm text-muted-foreground">
                    What are your key strengths, skills, or talents? Consider both technical and soft skills.
                  </p>
                  <Textarea
                    id="strengths"
                    placeholder="Example: I'm great at problem-solving, have strong communication skills, and enjoy working with data..."
                    rows={4}
                    {...register('strengths')}
                  />
                  {errors.strengths && (
                    <p className="text-sm text-destructive">{errors.strengths.message}</p>
                  )}
                </div>

                {/* Areas for Improvement */}
                <div className="space-y-2">
                  <Label htmlFor="weaknesses">Areas for Improvement</Label>
                  <p className="text-sm text-muted-foreground">
                    What skills would you like to develop or improve? This helps us recommend learning paths.
                  </p>
                  <Textarea
                    id="weaknesses"
                    placeholder="Example: I'd like to improve my public speaking skills, learn more about data analysis, or develop better time management..."
                    rows={4}
                    {...register('weaknesses')}
                  />
                  {errors.weaknesses && (
                    <p className="text-sm text-destructive">{errors.weaknesses.message}</p>
                  )}
                </div>

                {/* Career Goals */}
                <div className="space-y-2">
                  <Label htmlFor="careerGoals">Career Goals & Aspirations</Label>
                  <p className="text-sm text-muted-foreground">
                    What do you hope to achieve in your career? Think about your ideal work environment, impact you want to make, or specific roles you're interested in.
                  </p>
                  <Textarea
                    id="careerGoals"
                    placeholder="Example: I want to work in a technology company where I can solve complex problems and make a positive impact on users' lives. I'm interested in leadership roles and building innovative products..."
                    rows={5}
                    {...register('careerGoals')}
                  />
                  {errors.careerGoals && (
                    <p className="text-sm text-destructive">{errors.careerGoals.message}</p>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => router.push('/intro')}
                    disabled={isSubmitting}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Generating Recommendations...
                      </>
                    ) : (
                      <>
                        Get My Recommendations
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}