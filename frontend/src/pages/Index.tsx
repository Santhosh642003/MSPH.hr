import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Brain, MessageCircle, ClipboardCheck, BarChart3, Shield, Zap, Users } from 'lucide-react';

const Index = () => {
  return (
  <div className="min-h-screen gradient-hero">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-2xl gradient-primary shadow-primary">
              <Brain className="h-16 w-16 text-primary-foreground" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            HR AI Assistant
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Streamline your human resources operations with intelligent AI-powered tools. 
            Get instant answers, assess policies, and gain valuable insights.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/signup">
              <Button variant="hero" size="lg" className="w-full sm:w-auto">
                Get Started Free
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Sign In
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <Card className="shadow-elegant hover:shadow-primary transition-shadow duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 rounded-lg bg-primary text-primary-foreground w-fit mb-4">
                <MessageCircle className="h-6 w-6" />
              </div>
              <CardTitle>AI Chat Assistant</CardTitle>
              <CardDescription>
                Get instant answers to HR questions with our intelligent AI assistant
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Policy clarification</li>
                <li>• Benefits information</li>
                <li>• Compliance guidance</li>
                <li>• Process explanation</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-primary transition-shadow duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 rounded-lg bg-accent text-accent-foreground w-fit mb-4">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <CardTitle>Smart Questionnaires</CardTitle>
              <CardDescription>
                Assess HR policies and gather employee feedback efficiently
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Dynamic form generation</li>
                <li>• Multi-format questions</li>
                <li>• Real-time validation</li>
                <li>• Progress tracking</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="shadow-elegant hover:shadow-primary transition-shadow duration-300">
            <CardHeader className="text-center">
              <div className="mx-auto p-3 rounded-lg bg-secondary text-secondary-foreground w-fit mb-4">
                <BarChart3 className="h-6 w-6" />
              </div>
              <CardTitle>Analytics Dashboard</CardTitle>
              <CardDescription>
                View comprehensive summaries and actionable insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Response analytics</li>
                <li>• Export capabilities</li>
                <li>• Progress monitoring</li>
                <li>• Custom reports</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-8">Why Choose HR AI Assistant?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="p-4 rounded-full bg-primary-light mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure & Compliant</h3>
              <p className="text-muted-foreground">
                Enterprise-grade security with full compliance standards
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="p-4 rounded-full bg-primary-light mb-4">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
              <p className="text-muted-foreground">
                Get instant responses and rapid policy assessments
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="p-4 rounded-full bg-secondary mb-4">
                <Users className="h-8 w-8 text-secondary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
              <p className="text-muted-foreground">
                Built for teams with sharing and collaboration features
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <Card className="gradient-card shadow-elegant">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your HR Operations?</h2>
            <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
              Join thousands of HR professionals using AI to streamline their workflows and improve employee experience.
            </p>
            <Link to="/signup">
              <Button variant="hero" size="lg">
                Start Your Free Trial
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Index;
