'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { useAuthGuard } from '@/lib/auth';
import { useOnboardingStore } from '@/lib/store';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import Stepper from '@/components/stepper';

const introSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  age: z.string().min(1, 'Age is required'),
  educationLevel: z.string().min(1, 'Education level is required'),
  interests: z.array(z.string()).min(1, 'Select at least one interest'),
  careerDomains: z.array(z.string()).min(1, 'Select at least one career domain')
});

type IntroFormData = z.infer<typeof introSchema>;

const educationLevels = [
  'High School',
  'Bachelor\'s Degree',
  'Master\'s Degree',
  'PhD',
  'Trade/Vocational School',
  'Some College',
  'Associate Degree'
];

const availableInterests = [
  'Technology', 'Design', 'Business', 'Healthcare', 'Education', 
  'Science', 'Arts', 'Engineering', 'Marketing', 'Finance',
  'Writing', 'Research', 'Leadership', 'Problem Solving', 'Creativity'
];

const availableCareerDomains = [
  'Technology & Software', 'Healthcare & Medicine', 'Business & Finance',
  'Creative & Design', 'Education & Training', 'Engineering & Manufacturing',
  'Science & Research', 'Marketing & Sales', 'Government & Public Service',
  'Non-profit & Social Impact', 'Media & Communications', 'Legal & Compliance'
];

export default function IntroPage() {
  const isAuthenticated = useAuthGuard();
  const router = useRouter();
  const { introData, setIntroData } = useOnboardingStore();
  
  const [selectedInterests, setSelectedInterests] = useState<string[]>(introData.interests || []);
  const [selectedCareerDomains, setSelectedCareerDomains] = useState<string[]>(introData.careerDomains || []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<IntroFormData>({
    resolver: zodResolver(introSchema),
    defaultValues: {
      name: introData.name || '',
      age: introData.age || '',
      educationLevel: introData.educationLevel || '',
      interests: selectedInterests,
      careerDomains: selectedCareerDomains
    }
  });

  if (!isAuthenticated) {
    return null;
  }

  const addInterest = (interest: string) => {
    if (!selectedInterests.includes(interest)) {
      const newInterests = [...selectedInterests, interest];
      setSelectedInterests(newInterests);
      setValue('interests', newInterests);
    }
  };

  const removeInterest = (interest: string) => {
    const newInterests = selectedInterests.filter(i => i !== interest);
    setSelectedInterests(newInterests);
    setValue('interests', newInterests);
  };

  const addCareerDomain = (domain: string) => {
    if (!selectedCareerDomains.includes(domain)) {
      const newDomains = [...selectedCareerDomains, domain];
      setSelectedCareerDomains(newDomains);
      setValue('careerDomains', newDomains);
    }
  };

  const removeCareerDomain = (domain: string) => {
    const newDomains = selectedCareerDomains.filter(d => d !== domain);
    setSelectedCareerDomains(newDomains);
    setValue('careerDomains', newDomains);
  };

  const onSubmit = (data: IntroFormData) => {
    setIntroData(data);
    router.push('/career-form');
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
        <Stepper steps={steps} currentStep={1} className="mb-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Tell Us About Yourself</CardTitle>
              <p className="text-muted-foreground">
                Let's get to know you better so we can provide personalized career recommendations.
              </p>
            </CardHeader>
            
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                {/* Basic Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      placeholder="Enter your full name"
                      {...register('name')}
                    />
                    {errors.name && (
                      <p className="text-sm text-destructive">{errors.name.message}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      min="16"
                      max="100"
                      placeholder="Enter your age"
                      {...register('age')}
                    />
                    {errors.age && (
                      <p className="text-sm text-destructive">{errors.age.message}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="education">Education Level</Label>
                  <Select onValueChange={(value) => setValue('educationLevel', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your education level" />
                    </SelectTrigger>
                    <SelectContent>
                      {educationLevels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.educationLevel && (
                    <p className="text-sm text-destructive">{errors.educationLevel.message}</p>
                  )}
                </div>

                {/* Interests Section */}
                <div className="space-y-4">
                  <div>
                    <Label>Interests & Skills</Label>
                    <p className="text-sm text-muted-foreground">
                      Select areas that interest you or where you have skills.
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {availableInterests.map((interest) => (
                      <Badge
                        key={interest}
                        variant={selectedInterests.includes(interest) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/80"
                        onClick={() => 
                          selectedInterests.includes(interest) 
                            ? removeInterest(interest)
                            : addInterest(interest)
                        }
                      >
                        {interest}
                        {selectedInterests.includes(interest) && (
                          <X className="h-3 w-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>

                  {selectedInterests.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Selected Interests:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedInterests.map((interest) => (
                          <Badge key={interest} variant="secondary">
                            {interest}
                            <button
                              type="button"
                              onClick={() => removeInterest(interest)}
                              className="ml-2 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {errors.interests && (
                    <p className="text-sm text-destructive">{errors.interests.message}</p>
                  )}
                </div>

                {/* Career Domains Section */}
                <div className="space-y-4">
                  <div>
                    <Label>Preferred Career Domains</Label>
                    <p className="text-sm text-muted-foreground">
                      Which industries or fields would you like to work in?
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {availableCareerDomains.map((domain) => (
                      <Badge
                        key={domain}
                        variant={selectedCareerDomains.includes(domain) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/80"
                        onClick={() => 
                          selectedCareerDomains.includes(domain) 
                            ? removeCareerDomain(domain)
                            : addCareerDomain(domain)
                        }
                      >
                        {domain}
                        {selectedCareerDomains.includes(domain) && (
                          <X className="h-3 w-3 ml-1" />
                        )}
                      </Badge>
                    ))}
                  </div>

                  {selectedCareerDomains.length > 0 && (
                    <div>
                      <p className="text-sm font-medium mb-2">Selected Domains:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedCareerDomains.map((domain) => (
                          <Badge key={domain} variant="secondary">
                            {domain}
                            <button
                              type="button"
                              onClick={() => removeCareerDomain(domain)}
                              className="ml-2 hover:text-destructive"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {errors.careerDomains && (
                    <p className="text-sm text-destructive">{errors.careerDomains.message}</p>
                  )}
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-between pt-6 border-t">
                  <Button 
                    type="button" 
                    variant="outline"
                    onClick={() => router.push('/welcome')}
                  >
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                  
                  <Button type="submit">
                    Next: Career Assessment
                    <ArrowRight className="ml-2 h-4 w-4" />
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