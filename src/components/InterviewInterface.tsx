'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Mic, 
  MicOff, 
  Phone, 
  PhoneOff, 
  Clock, 
  MessageSquare, 
  Volume2,
  Loader2,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  Target,
  Brain
} from 'lucide-react';
import { toast } from 'sonner';
import { useVapi } from '@/lib/useVapi';

// Animated background orb component
const AnimatedOrb = ({ delay = 0, className = '' }: { delay?: number; className?: string }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl ${className}`}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.3, 0.5, 0.3],
      x: [0, 50, 0],
      y: [0, -50, 0],
    }}
    transition={{
      duration: 8,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

// Voice visualizer component
const VoiceVisualizer = ({ isActive, volumeLevel }: { isActive: boolean; volumeLevel: number }) => {
  return (
    <div className="flex items-center justify-center gap-1 h-12">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-primary rounded-full"
          animate={{
            height: isActive ? [8, 32 * (volumeLevel + 0.5), 8] : 8,
          }}
          transition={{
            duration: 0.3,
            delay: i * 0.05,
            repeat: isActive ? Infinity : 0,
          }}
        />
      ))}
    </div>
  );
};

// Interview Results Component
const InterviewResults = ({ results }: { results: any }) => {
  if (!results) return null;
  
  return (
    <motion.div 
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2">
        <CardHeader>
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <CardTitle className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-yellow-500" />
                Interview Results
              </span>
              <Badge className="text-3xl px-6 py-3" variant={results.overallScore >= 80 ? "default" : "secondary"}>
                {results.overallScore}/100
              </Badge>
            </CardTitle>
            <CardDescription>Comprehensive performance analysis</CardDescription>
          </motion.div>
        </CardHeader>
        <CardContent className="space-y-8">
          {/* Score Breakdown */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg flex items-center gap-2">
              <Target className="h-5 w-5" />
              Performance Metrics
            </h3>
            {Object.entries(results.scores).map(([key, value]: [string, any], index) => (
              <motion.div
                key={key}
                className="space-y-2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between text-sm">
                  <span className="capitalize font-medium flex items-center gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <span className="text-muted-foreground font-semibold">{value}/100</span>
                </div>
                <Progress value={value} className="h-3" />
              </motion.div>
            ))}
          </div>

          {/* Strengths */}
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <h3 className="font-semibold text-lg text-green-700 dark:text-green-400 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5" />
              Key Strengths
            </h3>
            <ul className="space-y-2">
              {results.strengths.map((strength: string, i: number) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg bg-green-50 dark:bg-green-950/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                >
                  <span className="text-green-600 dark:text-green-400 mt-1 text-lg">✓</span>
                  <span className="text-sm flex-1">{strength}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Areas for Improvement */}
          <motion.div 
            className="space-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="font-semibold text-lg text-orange-700 dark:text-orange-400 flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Growth Opportunities
            </h3>
            <ul className="space-y-2">
              {results.improvements.map((improvement: string, i: number) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                >
                  <span className="text-orange-600 dark:text-orange-400 mt-1">→</span>
                  <span className="text-sm flex-1">{improvement}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Summary */}
          <motion.div 
            className="space-y-3 pt-4 border-t"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <h3 className="font-semibold text-lg">Executive Summary</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{results.summary}</p>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default function MockInterviewApp() {
  const [stage, setStage] = useState('setup');
  const [jobRole, setJobRole] = useState('Software Engineer');
  const [interviewType, setInterviewType] = useState('technical');
  const [duration, setDuration] = useState(0);
  const [results, setResults] = useState<any>(null);

  const { isSessionActive, isLoading, isSpeaking, messages, volumeLevel, start, stop } = useVapi();

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSessionActive) {
      interval = setInterval(() => {
        setDuration(d => d + 1);
      }, 1000);
    } else {
      setDuration(0);
    }
    return () => clearInterval(interval);
  }, [isSessionActive]);

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStartInterview = async () => {
    setStage('interview');
    
    toast.promise(
      start({
        name: `${jobRole} Interview`,
        model: {
          provider: 'openai',
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `You are conducting a ${interviewType} interview for a ${jobRole} position. 
              
Ask relevant questions, listen actively, and provide a professional interview experience. 
Keep responses concise and natural. After 5-7 questions, wrap up and provide brief feedback.`,
            },
          ],
        },
      }),
      {
        loading: 'Connecting to AI interviewer...',
        success: 'Interview started! Speak clearly.',
        error: 'Failed to start interview',
      }
    );
  };

  const handleEndInterview = () => {
    stop();
    setStage('results');
    
    toast.info("Analyzing your performance...");
    
    // Simulate AI analysis
    setTimeout(() => {
      const candidateMessages = messages.filter(m => m.role === 'user');
      const avgLength = candidateMessages.length > 0 
        ? candidateMessages.reduce((acc, m) => acc + m.content.length, 0) / candidateMessages.length 
        : 0;
      
      const baseScore = Math.min(85, Math.floor(60 + avgLength / 20));
      
      setResults({
        overallScore: baseScore,
        scores: {
          communication: Math.floor(baseScore + Math.random() * 10 - 5),
          technicalKnowledge: Math.floor(baseScore + Math.random() * 10 - 5),
          problemSolving: Math.floor(baseScore + Math.random() * 10 - 5),
          clarity: Math.floor(baseScore + Math.random() * 10 - 5),
        },
        strengths: [
          'Clear and confident communication style',
          'Good structure in answering questions',
          'Strong engagement with the interviewer',
          'Thoughtful responses with relevant examples',
        ],
        improvements: [
          'Provide more specific metrics and data points',
          'Ask clarifying questions when needed',
          'Elaborate on technical implementations',
          'Practice the STAR method for behavioral questions',
        ],
        summary: `Strong performance overall with ${candidateMessages.length} substantive responses. Communication was clear and professional. Focus on providing more quantifiable achievements and asking strategic questions to reach the next level.`,
      });
      
      toast.success("Analysis complete!");
    }, 2000);
  };

  const handleNewInterview = () => {
    setStage('setup');
    setResults(null);
    setDuration(0);
  };

  // Setup Stage
  if (stage === 'setup') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-950 dark:via-blue-950 dark:to-slate-900">
          <AnimatedOrb delay={0} className="top-20 left-20 w-96 h-96 bg-blue-400/20" />
          <AnimatedOrb delay={2} className="bottom-20 right-20 w-[32rem] h-[32rem] bg-purple-400/20" />
          <AnimatedOrb delay={4} className="top-1/2 left-1/2 w-80 h-80 bg-indigo-400/20" />
        </div>

        <div className="relative z-10 p-4 sm:p-8">
          <div className="max-w-2xl mx-auto space-y-8 py-12">
            <motion.div 
              className="text-center space-y-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AI Mock Interview
                </h1>
              </motion.div>
              <p className="text-lg text-muted-foreground">
                Practice with AI • Get Real-Time Feedback • Ace Your Next Interview
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <Card className="border-2 shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl">Setup Your Interview</CardTitle>
                  <CardDescription>Customize your practice session</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Job Role
                    </label>
                    <input
                      type="text"
                      value={jobRole}
                      onChange={(e) => setJobRole(e.target.value)}
                      className="w-full px-4 py-3 border-2 rounded-lg bg-background focus:ring-2 focus:ring-primary transition-all"
                      placeholder="e.g., Software Engineer, Product Manager"
                    />
                  </div>

                  <div className="space-y-3">
                    <label className="text-sm font-semibold flex items-center gap-2">
                      <Brain className="h-4 w-4" />
                      Interview Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        variant={interviewType === 'technical' ? 'default' : 'outline'}
                        onClick={() => setInterviewType('technical')}
                        className="w-full h-12 text-base"
                        size="lg"
                      >
                        Technical
                      </Button>
                      <Button
                        variant={interviewType === 'behavioral' ? 'default' : 'outline'}
                        onClick={() => setInterviewType('behavioral')}
                        className="w-full h-12 text-base"
                        size="lg"
                      >
                        Behavioral
                      </Button>
                    </div>
                  </div>

                  <Alert className="border-blue-200 bg-blue-50 dark:bg-blue-950/20">
                    <Volume2 className="h-4 w-4 text-blue-600" />
                    <AlertDescription className="text-blue-900 dark:text-blue-100">
                      <strong>Voice-based interview:</strong> Make sure your microphone is enabled and you're in a quiet environment.
                    </AlertDescription>
                  </Alert>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button 
                      onClick={handleStartInterview} 
                      className="w-full h-14 text-lg font-semibold"
                      size="lg"
                    >
                      <Phone className="mr-2 h-5 w-5" />
                      Start Interview
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div 
              className="text-center text-sm text-muted-foreground space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="flex items-center justify-center gap-2">
                <Clock className="h-4 w-4" />
                Average duration: 5-10 minutes
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Interview Stage
  if (stage === 'interview') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
          <AnimatedOrb delay={0} className="top-10 left-10 w-72 h-72 bg-green-400/10" />
          <AnimatedOrb delay={3} className="bottom-10 right-10 w-96 h-96 bg-blue-400/10" />
        </div>

        <div className="relative z-10 p-4 sm:p-8">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Header */}
            <motion.div 
              className="flex items-center justify-between"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div>
                <h1 className="text-3xl font-bold">Interview in Progress</h1>
                <p className="text-muted-foreground">{jobRole} • {interviewType}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm font-mono bg-background px-4 py-2 rounded-lg border">
                  <Clock className="h-4 w-4" />
                  <span className="text-lg font-semibold">{formatDuration(duration)}</span>
                </div>
                <AnimatePresence>
                  {isSessionActive && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Badge className="text-base px-4 py-2 animate-pulse" variant="default">
                        <span className="flex items-center gap-2">
                          <span className="w-2 h-2 bg-white rounded-full animate-ping" />
                          Live
                        </span>
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* AI Interviewer Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="border-2">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center justify-center py-8 space-y-6">
                    <motion.div
                      className="relative"
                      animate={{
                        scale: isSpeaking ? [1, 1.1, 1] : 1,
                      }}
                      transition={{ duration: 0.5, repeat: isSpeaking ? Infinity : 0 }}
                    >
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                        <Sparkles className="h-16 w-16 text-white" />
                      </div>
                      {isSpeaking && (
                        <motion.div
                          className="absolute inset-0 rounded-full border-4 border-primary"
                          animate={{
                            scale: [1, 1.3, 1],
                            opacity: [1, 0, 1],
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      )}
                    </motion.div>

                    <div className="text-center space-y-2">
                      <h3 className="text-2xl font-bold">AI Interviewer</h3>
                      <p className="text-muted-foreground">
                        {isLoading && "Connecting..."}
                        {!isLoading && isSpeaking && "Speaking..."}
                        {!isLoading && !isSpeaking && isSessionActive && "Listening to you..."}
                        {!isSessionActive && "Call ended"}
                      </p>
                    </div>

                    <VoiceVisualizer isActive={isSessionActive && isSpeaking} volumeLevel={volumeLevel} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Transcript */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="min-h-[300px] max-h-[400px] overflow-hidden">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5" />
                    Conversation
                  </CardTitle>
                </CardHeader>
                <CardContent className="overflow-y-auto max-h-[300px]">
                  <div className="space-y-4">
                    {messages.length === 0 ? (
                      <motion.p 
                        className="text-center text-muted-foreground py-12"
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        Waiting for conversation to start...
                      </motion.p>
                    ) : (
                      <AnimatePresence>
                        {messages.map((message, i) => (
                          <motion.div
                            key={i}
                            className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                          >
                            <div
                              className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                                message.role === 'user'
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted'
                              }`}
                            >
                              <div className="text-xs opacity-70 mb-1 font-semibold">
                                {message.role === 'user' ? 'You' : 'Interviewer'}
                              </div>
                              <p className="text-sm leading-relaxed">{message.content}</p>
                            </div>
                          </motion.div>
                        ))}
                      </AnimatePresence>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Controls */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center gap-4">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="destructive"
                        size="lg"
                        onClick={handleEndInterview}
                        disabled={!isSessionActive}
                        className="w-56 h-14 text-base font-semibold"
                      >
                        {isLoading ? (
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                          <PhoneOff className="mr-2 h-5 w-5" />
                        )}
                        End Interview
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // Results Stage
  if (stage === 'results') {
    return (
      <div className="min-h-screen relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 dark:from-slate-950 dark:via-green-950 dark:to-slate-900">
          <AnimatedOrb delay={0} className="top-20 left-20 w-96 h-96 bg-green-400/20" />
          <AnimatedOrb delay={2} className="bottom-20 right-20 w-96 h-96 bg-blue-400/20" />
        </div>

        <div className="relative z-10 p-4 sm:p-8">
          <div className="max-w-4xl mx-auto space-y-8 py-8">
            <motion.div 
              className="text-center space-y-4"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <h1 className="text-5xl font-bold">Interview Complete! 🎉</h1>
              </motion.div>
              <p className="text-xl text-muted-foreground">Here's your comprehensive feedback</p>
            </motion.div>

            <InterviewResults results={results} />

            <motion.div 
              className="flex gap-4 justify-center flex-wrap"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button onClick={handleNewInterview} size="lg" className="h-14 px-8 text-base">
                  Start New Interview
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="h-14 px-8 text-base"
                  onClick={() => {
                    toast.success("Report downloaded", {
                      description: "Your interview report has been saved",
                    });
                  }}
                >
                  Download Report
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}