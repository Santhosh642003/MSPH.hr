import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { questionnaireAPI, QuestionnaireAnswer } from '@/lib/api';
import { BarChart3, Download, FileText, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const SummaryPage: React.FC = () => {
  const [summaryData, setSummaryData] = useState<QuestionnaireAnswer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadSummaryData();
  }, []);

  const loadSummaryData = async () => {
    try {
      setIsLoading(true);
      const response = await questionnaireAPI.getQuestionnaireSummary();
      setSummaryData(response.summary);
      setError(null);
    } catch (err) {
      setError('Failed to load summary data');
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load questionnaire summary. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    // Create CSV content
    const headers = ['Question', 'Answer Type', 'Response'];
    const csvContent = [
      headers.join(','),
      ...summaryData.map(item => 
        [
          `"${item.questionText}"`,
          `"${item.answerType}"`,
          `"${item.answer}"`
        ].join(',')
      )
    ].join('\n');

    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hr-questionnaire-summary-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);

    toast({
      title: "Export Complete",
      description: "Your questionnaire summary has been downloaded.",
    });
  };

  const getAnswerBadgeVariant = (answerType: string) => {
    switch (answerType) {
      case 'yes_no':
        return 'secondary';
      case 'multiple_choice':
        return 'default';
      case 'text':
        return 'outline';
      default:
        return 'secondary';
    }
  };

  const getAnswerTypeLabel = (answerType: string) => {
    switch (answerType) {
      case 'yes_no':
        return 'Yes/No';
      case 'multiple_choice':
        return 'Multiple Choice';
      case 'text':
        return 'Text Response';
      default:
        return answerType;
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center h-64">
          <div className="loading-dots">
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-elegant">
          <CardContent className="text-center py-12">
            <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Unable to Load Summary</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <Button onClick={loadSummaryData} variant="outline">
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (summaryData.length === 0) {
    return (
      <div className="max-w-4xl mx-auto">
        <Card className="shadow-elegant">
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Questionnaire Data</h2>
            <p className="text-muted-foreground mb-4">
              You haven't completed any questionnaires yet. Complete one to see your summary here.
            </p>
            <Button onClick={() => window.location.href = '/dashboard/questionnaire'} variant="hero">
              Take Questionnaire
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg gradient-primary">
            <BarChart3 className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Questionnaire Summary</h1>
            <p className="text-muted-foreground">Review your responses and insights</p>
          </div>
        </div>
        
        <Button onClick={handleExport} variant="outline" className="sm:w-auto w-full">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <CheckCircle className="h-8 w-8 text-accent" />
              <div>
                <p className="text-2xl font-bold">{summaryData.length}</p>
                <p className="text-sm text-muted-foreground">Questions Answered</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Calendar className="h-8 w-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">Today</p>
                <p className="text-sm text-muted-foreground">Last Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <FileText className="h-8 w-8 text-secondary-foreground" />
              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm text-muted-foreground">Completion Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Responses */}
      <Card className="shadow-elegant">
        <CardHeader>
          <CardTitle>Your Responses</CardTitle>
          <CardDescription>
            Detailed breakdown of your questionnaire answers
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {summaryData.map((item, index) => (
            <div key={item.questionId} className="border-b border-border last:border-b-0 pb-6 last:pb-0">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div className="flex-1">
                  <div className="flex items-start gap-2 mb-2">
                    <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm mt-0.5">
                      {index + 1}
                    </span>
                    <h3 className="font-medium leading-relaxed">{item.questionText}</h3>
                  </div>
                </div>
                <Badge variant={getAnswerBadgeVariant(item.answerType)} className="sm:shrink-0">
                  {getAnswerTypeLabel(item.answerType)}
                </Badge>
              </div>
              
              <div className="ml-8">
                <div className={`p-3 rounded-lg ${
                  item.answerType === 'text' 
                    ? 'bg-muted border border-border' 
                    : 'bg-primary-light border border-primary/20'
                }`}>
                  <p className={`${
                    item.answerType === 'text' 
                      ? 'text-foreground' 
                      : 'text-accent-foreground font-medium'
                  }`}>
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle className="text-lg">Need to Update Responses?</CardTitle>
            <CardDescription>
              Take the questionnaire again to update your answers
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => window.location.href = '/dashboard/questionnaire'} 
              variant="outline"
              className="w-full"
            >
              Retake Questionnaire
            </Button>
          </CardContent>
        </Card>

        <Card className="shadow-elegant">
          <CardHeader>
            <CardTitle className="text-lg">Have Questions?</CardTitle>
            <CardDescription>
              Chat with our AI assistant about your responses
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              onClick={() => window.location.href = '/dashboard/chat'} 
              variant="hero"
              className="w-full"
            >
              Ask AI Assistant
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SummaryPage;