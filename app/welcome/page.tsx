'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { useAuthGuard } from '@/lib/auth';
import { useAuthStore } from '@/lib/store';
import { 
  Compass, 
  MessageSquare, 
  ArrowRight, 
  Sparkles,
  Target,
  BookOpen,
  Users
} from 'lucide-react';
import Chatbot from '@/components/chatbot';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.2
    }
  }
};

export default function WelcomePage() {
  const isAuthenticated = useAuthGuard();
  const { user } = useAuthStore();

  if (!isAuthenticated) {
    return null; // Auth guard will handle redirect
  }

  const quickActions = [
    {
      title: 'Career Assessment',
      description: 'Take our comprehensive assessment to discover careers that match your interests and skills.',
      icon: Compass,
      href: '/intro',
      badge: 'Start Here',
      color: 'bg-blue-500'
    },
    {
      title: 'AI Career Assistant',
      description: 'Chat with our AI assistant to get instant answers about careers and guidance.',
      icon: MessageSquare,
      action: 'chat',
      badge: 'AI Powered',
      color: 'bg-purple-500'
    }
  ];

  const features = [
    {
      icon: Target,
      title: 'Personalized Recommendations',
      description: 'Get career suggestions tailored specifically to your profile and preferences.'
    },
    {
      icon: BookOpen,
      title: 'Learning Roadmaps',
      description: 'Follow step-by-step guides to develop the skills needed for your chosen career.'
    },
    {
      icon: Users,
      title: 'Expert Counselling',
      description: 'Connect with industry professionals for personalized career guidance.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial="initial"
          animate="animate"
          variants={staggerChildren}
          className="max-w-4xl mx-auto"
        >
          {/* Welcome Header */}
          <motion.div variants={fadeInUp} className="text-center mb-12">
            <div className="flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full mx-auto mb-6">
              <Sparkles className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Welcome back, {user?.name || 'Explorer'}! 👋
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to discover your perfect career path? Let's explore the opportunities 
              that await you and build a roadmap to success.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h2 className="text-2xl font-semibold mb-6 text-center">
              Choose Your Next Step
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {quickActions.map((action, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 group cursor-pointer">
                    {action.href ? (
                      <Link href={action.href}>
                        <CardHeader className="pb-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <action.icon className="h-6 w-6 text-white" />
                            </div>
                            <Badge variant="secondary">{action.badge}</Badge>
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors">
                            {action.title}
                          </CardTitle>
                          <CardDescription>{action.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button className="w-full group-hover:translate-x-1 transition-transform">
                            Get Started
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </CardContent>
                      </Link>
                    ) : (
                      <>
                        <CardHeader className="pb-4">
                          <div className="flex items-center justify-between mb-3">
                            <div className={`w-12 h-12 rounded-lg ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                              <action.icon className="h-6 w-6 text-white" />
                            </div>
                            <Badge variant="secondary">{action.badge}</Badge>
                          </div>
                          <CardTitle className="group-hover:text-primary transition-colors">
                            {action.title}
                          </CardTitle>
                          <CardDescription>{action.description}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">
                            Use the chat button in the bottom right corner to get started!
                          </p>
                        </CardContent>
                      </>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Features Overview */}
          <motion.div variants={fadeInUp} className="mb-16">
            <h2 className="text-2xl font-semibold mb-8 text-center">
              What You'll Discover
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="text-center h-full hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="h-8 w-8 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Progress Indicator */}
          <motion.div 
            variants={fadeInUp} 
            className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Your Journey Progress</h3>
              <Badge variant="outline">Just Started</Badge>
            </div>
            <div className="space-y-3">
              <div className="flex items-center text-sm">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                Account created ✓
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
                Complete career assessment
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
                Review personalized recommendations
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-gray-300 rounded-full mr-3"></div>
                Connect with career counsellor
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div 
            variants={fadeInUp} 
            className="text-center mt-12 p-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl text-white"
          >
            <h3 className="text-2xl font-bold mb-4">
              Ready to Transform Your Future?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Take the first step towards a fulfilling career. Our assessment takes 
              just 10 minutes and provides insights that could shape your entire future.
            </p>
            <Button asChild size="lg" variant="secondary">
              <Link href="/intro">
                Begin Career Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <Chatbot />
    </div>
  );
}