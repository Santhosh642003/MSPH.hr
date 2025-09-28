import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { questionnaireAPI, QuestionnaireAnswer } from '@/lib/api';
import { ClipboardCheck, CheckCircle, Save } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface Question {
  id: string;
  text: string;
  type: 'multiple_choice' | 'yes_no' | 'text';
  options?: string[];
  required: boolean;
}

const questionsData: Question[] = [
  {
    id: '1',
    text: 'Do you understand our current remote work policy?',
    type: 'yes_no',
    required: true,
  },
  {
    id: '2',
    text: 'How would you rate your satisfaction with current employee benefits?',
    type: 'multiple_choice',
    options: ['Very Dissatisfied', 'Dissatisfied', 'Neutral', 'Satisfied', 'Very Satisfied'],
    required: true,
  },
  {
    id: '3',
    text: 'Which HR policy area needs the most improvement?',
    type: 'multiple_choice',
    options: [
      'Performance Management',
      'Employee Benefits',
      'Work-Life Balance',
      'Professional Development',
      'Communication & Feedback',
      'Workplace Culture'
    ],
    required: true,
  },
  {
    id: '4',
    text: 'Are you comfortable with the current performance review process?',
    type: 'yes_no',
    required: true,
  },
  {
    id: '5',
    text: 'How often would you prefer to receive feedback from your manager?',
    type: 'multiple_choice',
    options: ['Weekly', 'Bi-weekly', 'Monthly', 'Quarterly', 'As needed'],
    required: true,
  },
  {
    id: '6',
    text: 'What is your preferred method of receiving HR communications?',
    type: 'multiple_choice',
    options: ['Email', 'Slack/Teams', 'In-person meetings', 'Company intranet', 'Mobile app'],
    required: false,
  },
  {
    id: '7',
    text: 'Please provide any additional feedback or suggestions regarding our HR policies:',
    type: 'text',
    required: false,
  },
];

const QuestionnairePage: React.FC = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const validateForm = (): boolean => {
    const requiredQuestions = questionsData.filter(q => q.required);
    const missingAnswers = requiredQuestions.filter(q => !answers[q.id]);
    
    if (missingAnswers.length > 0) {
      toast({
        variant: "destructive",
        title: "Missing Required Fields",
        description: `Please answer all required questions. Missing: ${missingAnswers.length} question(s).`,
      });
      return false;
    }
    
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const formattedAnswers: QuestionnaireAnswer[] = questionsData
        .filter(q => answers[q.id])
        .map(question => ({
          questionId: question.id,
          questionText: question.text,
          answerType: question.type,
          answer: answers[question.id],
        }));

      await questionnaireAPI.submitQuestionnaire(formattedAnswers);
      
      setSubmitted(true);
      toast({
        title: "Questionnaire Submitted",
        description: "Thank you! Your responses have been recorded successfully.",
        variant: "default",
      });

      setTimeout(() => {
        navigate('/dashboard/summary');
      }, 2000);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "Please try again. If the problem persists, contact support.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getProgress = () => {
    const requiredQuestions = questionsData.filter(q => q.required).length;
    const answeredRequired = questionsData.filter(q => q.required && answers[q.id]).length;
    return Math.round((answeredRequired / requiredQuestions) * 100);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="text-center shadow-elegant">
          <CardContent className="pt-6">
        <div className="mx-auto w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mb-4">
          <CheckCircle className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Questionnaire Submitted!</h2>
            <p className="text-muted-foreground mb-4">
              Thank you for your feedback. Your responses help us improve our HR policies and processes.
            </p>
            <Button onClick={() => navigate('/dashboard/summary')} variant="hero">
              View Summary
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 rounded-lg gradient-primary">
            <ClipboardCheck className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">HR Policy Questionnaire</h1>
            <p className="text-muted-foreground">Help us improve our HR policies by sharing your feedback</p>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="h-2 rounded-full gradient-primary transition-all duration-300"
            style={{ width: `${getProgress()}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          Progress: {getProgress()}% complete
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {questionsData.map((question, index) => (
          <Card key={question.id} className="shadow-elegant">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <span className="bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center text-sm">
                  {index + 1}
                </span>
                {question.text}
                {question.required && <span className="text-destructive">*</span>}
              </CardTitle>
            </CardHeader>
            
            <CardContent>
              {question.type === 'yes_no' && (
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id={`${question.id}-switch`}
                      checked={answers[question.id] === 'Yes'}
                      onCheckedChange={(checked) => 
                        handleAnswerChange(question.id, checked ? 'Yes' : 'No')
                      }
                    />
                    <Label htmlFor={`${question.id}-switch`}>
                      {answers[question.id] === 'Yes' ? 'Yes' : 'No'}
                    </Label>
                  </div>
                </div>
              )}

              {question.type === 'multiple_choice' && (
                <RadioGroup
                  value={answers[question.id] || ''}
                  onValueChange={(value) => handleAnswerChange(question.id, value)}
                >
                  {question.options?.map((option, optionIndex) => (
                    <div key={optionIndex} className="flex items-center space-x-2">
                      <RadioGroupItem value={option} id={`${question.id}-${optionIndex}`} />
                      <Label htmlFor={`${question.id}-${optionIndex}`} className="cursor-pointer">
                        {option}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              )}

              {question.type === 'text' && (
                <Textarea
                  placeholder="Enter your response..."
                  value={answers[question.id] || ''}
                  onChange={(e) => handleAnswerChange(question.id, e.target.value)}
                  className="min-h-[100px]"
                  maxLength={500}
                />
              )}
            </CardContent>
          </Card>
        ))}

        <div className="flex gap-4 pt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="flex-1"
          >
            Save Draft
          </Button>
          
          <Button
            type="submit"
            variant="hero"
            disabled={isSubmitting}
            className="flex-1"
          >
            {isSubmitting ? (
              <div className="loading-dots">
                <div></div>
                <div></div>
                <div></div>
              </div>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Submit Questionnaire
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default QuestionnairePage;